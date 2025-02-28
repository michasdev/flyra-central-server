import { UseCaseContract } from '@shared/domain/contracts/services/useCase.contract'
import { SmtpError, SmtpErrors } from '@mailer/domain/errors/gmailSmtpErrors'
import { Injectable } from '@nestjs/common'

type TSMTPErrorHandlerUseCaseInput = {
  error: any
}

type TSMTPErrorHandlerUseCaseOutput = SmtpError

@Injectable()
export class SMTPErrorHandlerUseCase
  implements
    UseCaseContract<
      TSMTPErrorHandlerUseCaseInput,
      TSMTPErrorHandlerUseCaseOutput
    >
{
  constructor() {}

  async resolve({
    error
  }: TSMTPErrorHandlerUseCaseInput): Promise<TSMTPErrorHandlerUseCaseOutput> {
    const errorMessage = error.message || ''
    const errorCode = error.code || ''

    if (errorMessage.toLowerCase().includes('invalid login') || errorCode === 'EAUTH') {
      return new SmtpErrors.AuthenticationFailed()
    }

    if (errorMessage.toLowerCase().includes('no recipients defined')) {
      return new SmtpErrors.InvalidRecipient()
    }

    if (
      errorMessage.toLowerCase().includes('message rejected') ||
      errorCode === 'EENVELOPE'
    ) {
      return new SmtpErrors.MessageRejected()
    }

    if (errorMessage.toLowerCase().includes('daily user sending quota exceeded')) {
      return new SmtpErrors.DailyLimitExceeded()
    }

    if (errorMessage.toLowerCase().includes('quota exceeded')) {
      return new SmtpErrors.QuotaExceeded()
    }

    if (
      errorMessage.toLowerCase().includes('service unavailable') ||
      errorCode === 'ECONNECTION'
    ) {
      return new SmtpErrors.ServiceUnavailable()
    }

    if (errorMessage.toLowerCase().includes('connection timeout') || errorCode === 'ETIMEDOUT') {
      return new SmtpErrors.ConnectionTimeout()
    }

    if (errorMessage.toLowerCase().includes('message too large')) {
      return new SmtpErrors.EmailSizeExceeded()
    }

    if (errorMessage.toLowerCase().includes('attachment error')) {
      return new SmtpErrors.InvalidAttachment()
    }

    if (errorMessage.toLowerCase().includes('suspected spam')) {
      return new SmtpErrors.SpamSuspicion()
    }

    if (errorMessage.toLowerCase().includes('blocked')) {
      return new SmtpErrors.BlockedSender()
    }

    if (errorMessage.toLowerCase().includes('unsupported authentication method')) {
      return new SmtpErrors.UnsupportedAuthenticationMethod()
    }

    return new SmtpErrors.UnknownError()
  }
}
