import { Process, Processor } from '@nestjs/bull'
import { Job } from 'bull'
import { MailerService } from '@nestjs-modules/mailer'
import { ENVIRONMENT } from '@config/environment'

interface ISendLoginCodeProcessorInput {
  to: string
  code: string
}

@Processor('emailSending')
export class SendLoginCodeProcessor {
  constructor(private readonly mailService: MailerService) {}

  @Process('sendLoginCodeEmail')
  async sendLoginCodeEmail(job: Job<ISendLoginCodeProcessorInput>) {
    const { to, code } = job.data
    console.log(to, code)
    try {
      await this.mailService.sendMail({
        to,
        subject: 'Seu código de login da Flyra',
        template: 'loginCode',
        context: {
          code: code
        },
        from: `"Flyra - Não Responda" <${ENVIRONMENT.EMAIL.USERNAME}>`
      })
    } catch (error) {
      console.log(error)
    }
  }
}
