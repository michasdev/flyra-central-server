import fastifyFormbody from '@fastify/formbody'
import { NestFactory } from '@nestjs/core'
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify'

import { Logs } from '@shared/infra/logs/logs'
import { SwaggerConfig } from '@shared/infra/swagger/swagger.config'

import { AppComponent } from './app'
import { AppModule } from './app.module'

async function bootstrap () {
  const nestInstance = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter()
  )

  const app = AppComponent
    .build(nestInstance)
    .registerPlugin(fastifyFormbody, { bodyLimit: 209_715_200 })
    .mergeBodyParser()

  void SwaggerConfig(app.getInstance())
  void Logs()

  await app.listen()
  void app.registerEnvironmentVariables()  
}
bootstrap()
