import { ENVIRONMENT } from '@config/environment'
import { BullModule } from '@nestjs/bull'
import { Module } from '@nestjs/common'
import { MailerModule as NestMailerModule } from '@nestjs-modules/mailer'
import { join } from 'path'
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { MailerController } from '@mailer/presentation/controllers/mailer.controller'
import { SendValidateAccountEmailUseCase } from '@mailer/application/usecases/sendValidateAccountEmailUseCase'
import { EmailProcessor } from '@mailer/infra/bull/processors/email.processor'

@Module({
  imports: [
    BullModule.forRoot({
      redis: {
        host: ENVIRONMENT.REDIS.HOST,
        port: ENVIRONMENT.REDIS.PORT,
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
        adapter: new HandlebarsAdapter(),
      },
    })
  ],
  controllers: [MailerController],
  providers: [SendValidateAccountEmailUseCase, EmailProcessor]
})
export class MailerModule {}
