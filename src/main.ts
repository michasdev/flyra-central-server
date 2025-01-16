import { NestFactory, Reflector } from '@nestjs/core'
import { AppModule } from './app.module'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common'
import { BootstrapLog } from './shared/utils/bootstrapLog'
import { ENVIRONMENT } from './config/environment'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  // Swagger Config
  const config = new DocumentBuilder()
    .setTitle('Flyra Central Server (NestJS)')
    .setDescription(
      'Backend central de serviços Flyra, responsável por gerenciar todos os drones e gerenciar os outros serviços (frontend, app mobile, app desktop).'
    )
    .setVersion('1.0')
    .build()

  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('swagger', app, document)

  app.useGlobalPipes(new ValidationPipe())
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)))

  app.enableCors({
    origin: '*', 
    methods: 'GET,POST,PUT,DELETE'
  })

  await app.listen(ENVIRONMENT.PORT, async () => {
    BootstrapLog({
      config: {
        environment: ENVIRONMENT.NODE_ENV,
        hostname: (await app.getUrl()) ?? 'localhost',
        package_json_body: {
          name: 'Flyra Central Server',
          version: '1.0.0'
        },
        database_url: ENVIRONMENT.DATA_BASE.URL ?? 'none',
        swagger: true
      }
    })
  })
}
bootstrap()
