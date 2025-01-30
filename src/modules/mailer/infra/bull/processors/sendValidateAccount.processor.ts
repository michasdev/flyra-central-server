import { Process, Processor } from '@nestjs/bull'
import { Job } from 'bull'
import { MailerService } from '@nestjs-modules/mailer'
import { ENVIRONMENT } from '@config/environment'

interface ISendValidateAccountProcessorInput {
  to: string
  code: string
}
//PS: This processor is not being used in the project

@Processor('emailSending')
export class SendValidateAccountProcessor {
  constructor(private readonly mailService: MailerService) {}

  @Process('sendValidateAccountEmail')
  async sendValidateAccountEmail(job: Job<ISendValidateAccountProcessorInput>) {
    const { to, code } = job.data
    await this.mailService.sendMail({
      to,
      subject: 'Validação de conta Flyra',
      template: 'validateAccount',
      context: {
        code: code
      },
      from: `"Flyra - Não Responda" <${ENVIRONMENT.EMAIL.USERNAME}>`
    })
  }
}
