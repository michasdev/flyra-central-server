import { IUseCaseContract } from '@shared/domain/contracts/useCase.contract'
import { Either, Result, UseCaseError, left, right } from '@shared/domain/core'
import { HttpStatus, Injectable } from '@nestjs/common'
import { SmtpError } from '@mailer/domain/errors/gmailSmtpErrors'
import { MailerService } from '@nestjs-modules/mailer'
import { ENVIRONMENT } from '@config/environment'
import { SMTPErrorHandlerUseCase } from '@mailer/application/usecases/smtpErrorHandlerUseCase'

type TValidateAccountMailerUseCaseInput = {
  to: string
  code: string
}

type TValidateAccountMailerUseCaseOutput = Either<
  SmtpError,
  Result<{
    message: string
    success: boolean
  }>
>

@Injectable()
export class ValidateAccountMailerUseCase
  implements
    IUseCaseContract<
      TValidateAccountMailerUseCaseInput,
      TValidateAccountMailerUseCaseOutput
    >
{
  constructor(
    private readonly mailService: MailerService,
    private readonly smtpErrorHandlerUseCase: SMTPErrorHandlerUseCase
  ) {}

  async run(
    data: TValidateAccountMailerUseCaseInput
  ): Promise<TValidateAccountMailerUseCaseOutput> {
    try {
      await this.mailService.sendMail({
        to: data.to,
        subject: 'Validação de conta Flyra',
        template: 'validateAccount',
        context: {
          code: data.code
        },
        from: `"Flyra - Não Responda" <${ENVIRONMENT.EMAIL.USERNAME}>`
      })
    } catch (error) {
      const handledError = await this.smtpErrorHandlerUseCase.run({ error })
      return left(handledError)
    }
    return right(
      Result.ok({
        message: 'Email enviado com sucesso',
        success: true
      }),
      HttpStatus.CREATED
    )
  }
}
