import { UseCaseContract } from '@shared/domain/contracts/services/useCase.contract'
import { Either, Result, UseCaseError, left, right } from '@shared/domain/core'
import { HttpStatus, Injectable } from '@nestjs/common'
import { SmtpError } from '@mailer/domain/errors/gmailSmtpErrors'
import { MailerService } from '@nestjs-modules/mailer'
import { ENVIRONMENT } from '@config/environment'
import { SMTPErrorHandlerUseCase } from '@mailer/application/usecases/smtpErrorHandlerUseCase'

type TLoginCodeMailerUseCaseInput = {
  to: string
  code: string
}

type TLoginCodeMailerUseCaseOutput = Either<
  SmtpError,
  Result<{
    message: string
    success: boolean
  }>
>

@Injectable()
export class LoginCodeMailerUseCase
  implements
    UseCaseContract<
      TLoginCodeMailerUseCaseInput,
      TLoginCodeMailerUseCaseOutput
    >
{
  constructor(private readonly mailService: MailerService,
    private readonly smtpErrorHandlerUseCase: SMTPErrorHandlerUseCase
  ) {}

  async resolve(
    data: TLoginCodeMailerUseCaseInput
  ): Promise<TLoginCodeMailerUseCaseOutput> {
    try {
      await this.mailService.sendMail({
        to: data.to,
        subject: 'Seu código de login da Flyra',
        template: 'loginCode',
        context: {
          code: data.code
        },
        from: `"Flyra - Não Responda" <${ENVIRONMENT.EMAIL.USERNAME}>`
      })
    } catch (error) {
      const handledError = await this.smtpErrorHandlerUseCase.resolve({ error })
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
