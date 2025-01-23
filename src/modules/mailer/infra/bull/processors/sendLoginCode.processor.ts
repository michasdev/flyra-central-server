import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { MailerService } from '@nestjs-modules/mailer';
import { ENVIRONMENT } from '@config/environment';

interface ISendLoginCodeProcessorInput {
    to: string
    code: string
}

@Processor('emailSending')
export class SendLoginCodeProcessor {
  constructor(private readonly mailService: MailerService) {}

  @Process('sendLoginCodeEmail')
  async sendLoginCodeEmail(job: Job<ISendLoginCodeProcessorInput>) {
    const { data } = job;
    await this.mailService.sendMail({ 
      ...data,
      subject: 'Seu código de login da Flyra',
      template: 'loginCode',
      context: {
        code: data.code
      },
      from: `"Flyra - Não Responda" <${ENVIRONMENT.EMAIL.USERNAME}>`
    });
  }
}