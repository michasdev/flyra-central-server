import { MailerModule as NestMailerModule } from '@nestjs-modules/mailer'
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter'
import { BullModule } from '@nestjs/bull'
import { Module } from '@nestjs/common'
import { CqrsModule } from '@nestjs/cqrs'
import { join } from 'path'

import { ENVIRONMENT } from '@main/env/environment'

import { LoginCodeGeneratedHandler } from '@mailer/application/handlers/login-code-generated.handler'
import { ResetPasswordEventHandler } from '@mailer/application/handlers/reset-password.handler'
import { MailProcessor } from '@mailer/infra/queue/mail.processor'
@Module({
  imports: [
    BullModule.forRoot({
      redis: {
        host: ENVIRONMENT.REDIS.HOST,
        port: ENVIRONMENT.REDIS.PORT,
      },
    }),
    BullModule.registerQueue({
      name: 'emailSending',
    }),
    NestMailerModule.forRoot({
      transport: {
        host: ENVIRONMENT.EMAIL.HOST,
        port: ENVIRONMENT.EMAIL.PORT,
        secure: true,
        auth: {
          user: ENVIRONMENT.EMAIL.USERNAME,
          pass: ENVIRONMENT.EMAIL.PASSWORD,
        },
      },
      defaults: {
        from: `"Flyra - Não Responda" <${ENVIRONMENT.EMAIL.USERNAME}>`, // E-mail que aparecerá no "De"
      },
      template: {
        dir: join(__dirname, 'infra', 'templates'),
        adapter: new HandlebarsAdapter(),
      },
    }),
    CqrsModule,
  ],
  controllers: [],
  providers: [
    MailProcessor,
    LoginCodeGeneratedHandler,
    ResetPasswordEventHandler,
  ],
  exports: [],
})
export class MailerModule {}
