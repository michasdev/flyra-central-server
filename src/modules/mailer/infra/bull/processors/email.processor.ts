import { ENVIRONMENT } from '@config/environment';
import { MailerService } from '@nestjs-modules/mailer';
import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { IMailModel } from 'src/modules/mailer/domain/models/mail.model';

@Processor('emailSending')
export class EmailProcessor {
  constructor(private readonly mailService: MailerService) {}

  @Process('sendValidateAccountEmail')
  async sendWelcomeEmail(job: Job<IMailModel>) {
    console.log('Processing job: ', job.id);
    const { data } = job.data;
    console.log('Sending email to: ', data.to);
    await this.mailService.sendMail({ 
      ...data,
      subject: 'Validação de conta',
      template: 'validateAccount',
      from: `"Flyra - Não Responda" <${ENVIRONMENT.EMAIL.USERNAME}>`
    });
  }
}


