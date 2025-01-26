import { LoginCodeMailerUseCase } from '@mailer/application/usecases/loginCodeMailerUseCase';
import { MailerService } from '@nestjs-modules/mailer';
import { SMTPErrorHandlerUseCase } from '@mailer/application/usecases/smtp-error-handler.use-case';
import { SmtpErrors } from '@mailer/domain/errors/gmailSmtpErrors';

describe('LoginCodeMailerUseCase', () => {
  let loginCodeMailerUseCase: LoginCodeMailerUseCase;
  let mailerService: MailerService;
  let smtpErrorHandlerUseCase: SMTPErrorHandlerUseCase;

  beforeEach(() => {
    mailerService = {
      sendMail: jest.fn(), // Mock for the sendMail method
    } as unknown as MailerService;

    smtpErrorHandlerUseCase = {
      run: jest.fn(), // Mock for the run method
    } as unknown as SMTPErrorHandlerUseCase;

    loginCodeMailerUseCase = new LoginCodeMailerUseCase(
      mailerService,
      smtpErrorHandlerUseCase
    );
  });

  it('should send an email successfully', async () => {
    const input = { to: 'user@example.com', code: '123456' };

    jest.spyOn(mailerService, 'sendMail').mockResolvedValueOnce(undefined);

    const result = await loginCodeMailerUseCase.run(input);

    expect(mailerService.sendMail).toHaveBeenCalledWith({
      to: input.to,
      subject: 'Seu código de login da Flyra',
      template: 'loginCode',
      context: { code: input.code },
      from: expect.any(String),
    });

    expect(result.isRight()).toBeTruthy();
    if (result.isRight()) {
      expect(result.value.getResult()).toEqual({
        message: 'Email enviado com sucesso',
        success: true,
      });
    }
  });

  it('should return an error when email sending fails due to AuthenticationFailed', async () => {
    const input = { to: 'user@example.com', code: '123456' };

    jest.spyOn(mailerService, 'sendMail').mockRejectedValueOnce(new Error('SMTP Error'));
    jest.spyOn(smtpErrorHandlerUseCase, 'run').mockResolvedValueOnce(new SmtpErrors.AuthenticationFailed());

    const result = await loginCodeMailerUseCase.run(input);

    expect(mailerService.sendMail).toHaveBeenCalled();
    expect(smtpErrorHandlerUseCase.run).toHaveBeenCalledWith({
      error: new Error('SMTP Error'),
    });

    expect(result.isLeft()).toBeTruthy();
    if (result.isLeft()) {
      expect(result.value).toEqual(new SmtpErrors.AuthenticationFailed());
    }
  });

  it('should return an error when email sending fails due to InvalidSender', async () => {
    const input = { to: 'user@example.com', code: '123456' };

    jest.spyOn(mailerService, 'sendMail').mockRejectedValueOnce(new Error('SMTP Error'));
    jest.spyOn(smtpErrorHandlerUseCase, 'run').mockResolvedValueOnce(new SmtpErrors.InvalidSender());

    const result = await loginCodeMailerUseCase.run(input);

    expect(mailerService.sendMail).toHaveBeenCalled();
    expect(smtpErrorHandlerUseCase.run).toHaveBeenCalledWith({
      error: new Error('SMTP Error'),
    });

    expect(result.isLeft()).toBeTruthy();
    if (result.isLeft()) {
      expect(result.value).toEqual(new SmtpErrors.InvalidSender());
    }
  });
});
