import { ENVIRONMENT } from '@config/environment'
import { BullModule } from '@nestjs/bull'
import { Module } from '@nestjs/common'
import { MailerModule as NestMailerModule } from '@nestjs-modules/mailer'
import { join } from 'path'
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter'
import { MailerController } from '@mailer/presentation/controllers/mailer.controller'
import { ValidateAccountMailerUseCase } from '@mailer/application/usecases/validateAccountMailerUseCase'
import { EmailProcessor } from '@mailer/infra/bull/processors/email.processor'
import { LoginCodeMailerUseCase } from '@mailer/application/usecases/loginCodeMailerUseCase'
import { SendLoginCodeProcessor } from '@mailer/infra/bull/processors/sendLoginCode.processor'
import { SMTPErrorHandlerUseCase } from '@mailer/application/usecases/smtpErrorHandlerUseCase'
import { ResetPasswordCodeMailerUseCase } from '@mailer/application/usecases/resetPasswordCodeMailerUseCase'

@Module({
  imports: [
    BullModule.forRoot({
      redis: {
        host: ENVIRONMENT.REDIS.HOST,
        port: ENVIRONMENT.REDIS.PORT
      }
    }),
    BullModule.registerQueue({
      name: 'emailSending'
    }),
    NestMailerModule.forRoot({
      transport: {
        host: ENVIRONMENT.EMAIL.HOST,
        port: ENVIRONMENT.EMAIL.PORT,
        secure: true,
        auth: {
          user: ENVIRONMENT.EMAIL.USERNAME,
          pass: ENVIRONMENT.EMAIL.PASSWORD
        }
      },
      defaults: {
        from: `"Flyra - Não Responda" <${ENVIRONMENT.EMAIL.USERNAME}>` // E-mail que aparecerá no "De"
      },
      template: {
        dir: join(__dirname, 'presentation', 'templates'),
        adapter: new HandlebarsAdapter()
      }
    })
  ],
  controllers: [MailerController],
  providers: [
    ValidateAccountMailerUseCase,
    LoginCodeMailerUseCase,
    ResetPasswordCodeMailerUseCase,
    SendLoginCodeProcessor,
    SMTPErrorHandlerUseCase,
    EmailProcessor
  ],
  exports: [
    ValidateAccountMailerUseCase,
    LoginCodeMailerUseCase,
    ResetPasswordCodeMailerUseCase
  ]
})
export class MailerModule {}
