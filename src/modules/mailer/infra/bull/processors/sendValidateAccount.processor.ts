import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { MailerService } from '@nestjs-modules/mailer';
import { ENVIRONMENT } from '@config/environment';

interface ISendValidateAccountProcessorInput {
    to: string
}

@Processor('emailSending')
export class SendValidateAccountProcessor {
  constructor(private readonly mailService: MailerService) {}

  @Process('sendValidateAccountEmail')
  async sendValidateAccountEmail(job: Job<ISendValidateAccountProcessorInput>) {
    const { data } = job;
    await this.mailService.sendMail({ 
      ...data,
      subject: 'Validação de conta',
      template: 'validateAccount',
      from: `"Flyra - Não Responda" <${ENVIRONMENT.EMAIL.USERNAME}>`
    });
  }
}