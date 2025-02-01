import { IUseCaseContract } from '@shared/domain/contracts/useCase.contract'
import { Either, Result, UseCaseError, left, right } from '@shared/domain/core'
import { HttpStatus, Injectable } from '@nestjs/common'
import { SmtpError } from '@mailer/domain/errors/gmailSmtpErrors'
import { MailerService } from '@nestjs-modules/mailer'
import { ENVIRONMENT } from '@config/environment'
import { SMTPErrorHandlerUseCase } from '@mailer/application/usecases/smtpErrorHandlerUseCase'

type TResetPasswordCodeMailerUseCaseInput = {
  to: string
  link: string
}

type TResetPasswordCodeMailerUseCaseOutput = Either<
  SmtpError,
  Result<{
    message: string
    success: boolean
  }>
>

@Injectable()
export class ResetPasswordCodeMailerUseCase
  implements
    IUseCaseContract<
      TResetPasswordCodeMailerUseCaseInput,
      TResetPasswordCodeMailerUseCaseOutput
    >
{
  constructor(
    private readonly mailService: MailerService,
    private readonly smtpErrorHandlerUseCase: SMTPErrorHandlerUseCase
  ) {}

  async run(
    data: TResetPasswordCodeMailerUseCaseInput
  ): Promise<TResetPasswordCodeMailerUseCaseOutput> {
    try {
      await this.mailService.sendMail({
        to: data.to,
        subject: 'Recuperação de Senha',
        template: 'resetPasswordCode',
        context: {
          resetLink: data.link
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
