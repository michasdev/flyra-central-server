import { MailerService } from '@nestjs-modules/mailer'
import { Process, Processor } from '@nestjs/bull'
import { Job } from 'bull'

import { ENVIRONMENT } from '@main/env/environment'

@Processor('emailSending')
export class MailProcessor {
  constructor(private readonly mailService: MailerService) {}

  @Process('send-login-code')
  async handleSendLoginCode(job: Job<{ to: string; code: string }>) {
    const { to, code } = job.data
    await this.mailService.sendMail({
      to,
      subject: 'Seu código de login da Flyra',
      template: 'loginCode',
      context: {
        code: code,
      },
      from: `"Flyra - Não Responda" <${ENVIRONMENT.EMAIL.USERNAME}>`,
    })
  }

  @Process('send-reset-password-code')
  async handleSendResetPasswordCode(
    job: Job<{ to: string; resetLink: string }>,
  ) {
    const { to, resetLink } = job.data
    await this.mailService.sendMail({
      to,
      subject: 'Recuperação de senha - Flyra',
      template: 'resetPassword',
      context: {
        resetLink,
      },
      from: `"Flyra - Não Responda" <${ENVIRONMENT.EMAIL.USERNAME}>`,
    })
  }
}
