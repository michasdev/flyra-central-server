import { Test, TestingModule } from '@nestjs/testing'
import { SMTPErrorHandlerUseCase } from '@mailer/application/usecases/smtpErrorHandlerUseCase'
import { SmtpErrors } from '@mailer/domain/errors/gmailSmtpErrors'

describe('SMTPErrorHandlerUseCase', () => {
  let smtpErrorHandlerUseCase: SMTPErrorHandlerUseCase

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SMTPErrorHandlerUseCase]
    }).compile()

    smtpErrorHandlerUseCase = module.get<SMTPErrorHandlerUseCase>(
      SMTPErrorHandlerUseCase
    )
  })

  it('should return AuthenticationFailed error for invalid login', async () => {
    const error = { message: 'Invalid login', code: 'EAUTH' }
    const result = await smtpErrorHandlerUseCase.resolve({ error })
    expect(result).toBeInstanceOf(SmtpErrors.AuthenticationFailed)
  })

  it('should return InvalidRecipient error for no recipients defined', async () => {
    const error = { message: 'No recipients defined', code: '' }
    const result = await smtpErrorHandlerUseCase.resolve({ error })
    expect(result).toBeInstanceOf(SmtpErrors.InvalidRecipient)
  })

  it('should return MessageRejected error for message rejection', async () => {
    const error = { message: 'Message rejected', code: 'EENVELOPE' }
    const result = await smtpErrorHandlerUseCase.resolve({ error })
    expect(result).toBeInstanceOf(SmtpErrors.MessageRejected)
  })

  it('should return DailyLimitExceeded error for daily user sending quota exceeded', async () => {
    const error = { message: 'Daily user sending quota exceeded', code: '' }
    const result = await smtpErrorHandlerUseCase.resolve({ error })
    expect(result).toBeInstanceOf(SmtpErrors.DailyLimitExceeded)
  })

  it('should return QuotaExceeded error for quota exceeded', async () => {
    const error = { message: 'Quota exceeded', code: '' }
    const result = await smtpErrorHandlerUseCase.resolve({ error })
    expect(result).toBeInstanceOf(SmtpErrors.QuotaExceeded)
  })

  it('should return ServiceUnavailable error for service unavailable', async () => {
    const error = { message: 'Service unavailable', code: 'ECONNECTION' }
    const result = await smtpErrorHandlerUseCase.resolve({ error })
    expect(result).toBeInstanceOf(SmtpErrors.ServiceUnavailable)
  })

  it('should return ConnectionTimeout error for connection timeout', async () => {
    const error = { message: 'Connection timeout', code: 'ETIMEDOUT' }
    const result = await smtpErrorHandlerUseCase.resolve({ error })
    expect(result).toBeInstanceOf(SmtpErrors.ConnectionTimeout)
  })

  it('should return EmailSizeExceeded error for message too large', async () => {
    const error = { message: 'Message too large', code: '' }
    const result = await smtpErrorHandlerUseCase.resolve({ error })
    expect(result).toBeInstanceOf(SmtpErrors.EmailSizeExceeded)
  })

  it('should return InvalidAttachment error for attachment error', async () => {
    const error = { message: 'Attachment error', code: '' }
    const result = await smtpErrorHandlerUseCase.resolve({ error })
    expect(result).toBeInstanceOf(SmtpErrors.InvalidAttachment)
  })

  it('should return SpamSuspicion error for suspected spam', async () => {
    const error = { message: 'Suspected spam', code: '' }
    const result = await smtpErrorHandlerUseCase.resolve({ error })
    expect(result).toBeInstanceOf(SmtpErrors.SpamSuspicion)
  })

  it('should return BlockedSender error for blocked sender', async () => {
    const error = { message: 'Blocked', code: '' }
    const result = await smtpErrorHandlerUseCase.resolve({ error })
    expect(result).toBeInstanceOf(SmtpErrors.BlockedSender)
  })

  it('should return UnsupportedAuthenticationMethod error for unsupported authentication method', async () => {
    const error = { message: 'Unsupported authentication method', code: '' }
    const result = await smtpErrorHandlerUseCase.resolve({ error })
    expect(result).toBeInstanceOf(SmtpErrors.UnsupportedAuthenticationMethod)
  })

  it('should return UnknownError for unknown errors', async () => {
    const error = { message: 'Unknown error', code: '' }
    const result = await smtpErrorHandlerUseCase.resolve({ error })
    expect(result).toBeInstanceOf(SmtpErrors.UnknownError)
  })
})
