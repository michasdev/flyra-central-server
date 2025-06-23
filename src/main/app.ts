import { Logger, ValidationPipe } from '@nestjs/common'
import { AbstractHttpAdapter, HttpAdapterHost } from '@nestjs/core'
import { MicroserviceOptions, Transport } from '@nestjs/microservices'
import { NestFastifyApplication } from '@nestjs/platform-fastify'
import 'colors'
import {
  FastifyPluginCallback,
  FastifyPluginOptions,
  FastifyRegisterOptions,
  RawServerDefault,
} from 'fastify'
import { hostname } from 'os'

import { DTOErrors } from '@shared/application/errors/dtoErrors'
import { SecurityHeadersInterceptor } from '@shared/infra/decorators/securityHeaders'
import { FastifyHttpExceptionFilter } from '@shared/infra/exceptions/fastify-http.exception'
import { CaptureExceptionFilter } from '@shared/infra/logs/catch.logs'

import { ENVIRONMENT } from './env/environment'

/**
 * @class AppComponent
 * @description
 * The `AppComponent` class implements the `DESIGNER COMPOSE` pattern to orchestrate and organize
 * the application's configuration objects. This allows the application's configurations
 * to be better tested and distributed in a modular and extensible manner.
 *
 * The class encapsulates the NestFastify application and provides methods to register plugins,
 * configure body parsers, add security headers, and capture exceptions.
 *
 * @example
 * const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter());
 *
 * AppComponent.build(app)
 *   .registerPlugin(somePlugin, someOptions)
 *   .mergeBodyParser('json', 209_715_200)
 *   .useSecurityHeaders()
 *   .useCaptureExceptions(app.get(HttpAdapterHost));
 */
export class AppComponent {
  readonly #appLogger: Logger = new Logger('AppConstructor')

  private constructor(
    protected readonly app: NestFastifyApplication<RawServerDefault>,
  ) {
    app.enableCors()
    app.use('trust proxy', true)
    app.setGlobalPrefix('api')

    this.useSecurityHeaders()
    this.useCaptureExceptions(app.get(HttpAdapterHost))
    this.registerValidators()
    this.registerMicroservices()
  }

  public getInstance(): NestFastifyApplication<RawServerDefault> {
    return this.app
  }

  public static build(
    app: NestFastifyApplication<RawServerDefault>,
  ): AppComponent {
    return new AppComponent(app)
  }

  public registerPlugin<Options extends FastifyPluginOptions = any>(
    plugin: FastifyPluginCallback<Options>,
    opts?: FastifyRegisterOptions<Options>,
  ): this {
    void this.app.register(plugin, opts)
    this.#appLogger.log(`Plugin ${plugin.name} registered`)
    return this
  }

  public mergeBodyParser(parserRaw = 'json', limit = 209_715_200): this {
    void this.app.useBodyParser(parserRaw, {
      bodyLimit: limit,
    })
    this.#appLogger.log(`Body parser ${parserRaw} merged with limit ${limit}`)
    return this
  }

  private useSecurityHeaders(): void {
    void this.app.useGlobalInterceptors(new SecurityHeadersInterceptor())
    this.#appLogger.log('Security headers enabled')
  }

  private useCaptureExceptions({
    httpAdapter,
  }: HttpAdapterHost<AbstractHttpAdapter<any, any, any>>): void {
    void this.app.useGlobalFilters(new CaptureExceptionFilter(httpAdapter))
    void this.app.useGlobalFilters(new FastifyHttpExceptionFilter(httpAdapter))
    this.#appLogger.log('Exception filter enabled')
  }

  private registerValidators(): void {
    void this.app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
        exceptionFactory(errors) {
          return new DTOErrors(errors)
        },
      }),
    )
    this.#appLogger.log('Validators registered')
  }

  private registerMicroservices(): void {
    void this.app.connectMicroservice<MicroserviceOptions>({
      transport: Transport.RMQ,
      options: {
        urls: [ENVIRONMENT.RABBITMQ.URL],
        queue: 'data_queue',
        queueOptions: { durable: false },
      },
    })
  }

  public registerEnvironmentVariables(): void {
    this.#appLogger.log(
      '=============== ENVIRONMENT VARIABLES ==============='.blue,
    )

    for (const [key, value] of Object.entries(ENVIRONMENT)) {
      if (typeof value === 'object' && value !== null) {
        for (const [keyENV, valueENV] of Object.entries(value))
          this.#appLogger.log(
            `${key.white} - ${keyENV}: ${valueENV?.toString()?.magenta}`,
          )
      } else if (typeof value === 'function') {
        const func = value as () => any
        this.#appLogger.log(`${func.name.white}: ${func().toString().magenta}`)
      } else {
        this.#appLogger.log(`${key.white}: ${value.toString().magenta}`)
      }
    }

    this.#appLogger.log(
      '====================================================='.blue,
    )
  }

  public async listen(port = ENVIRONMENT.PORT): Promise<this> {
    await this.app.startAllMicroservices()
    void (await this.app.listen(port, '0.0.0.0', () => {
      this.#appLogger.log(
        `Application is running is litenning on ${port} when in ${hostname}`,
      )
    }))
    return this
  }
}
