import { UseCaseContract } from '@shared/domain/contracts/services/useCase.contract'
import { Either, left, Result, right } from '@shared/domain/core'
import { Injectable } from '@nestjs/common'
import { UserRepositoryContract } from '@user/domain/contracts/userRepository.contract'
import {
  VerificationCodeEntity,
  VerificationCodeType
} from '@auth/domain/entities/verificationCodeEntity'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verificationCodeRepository.contract'
import { ValidateAccountMailerUseCase } from '@mailer/application/usecases/validateAccountMailerUseCase'
import { SmtpError } from '@mailer/domain/errors/gmailSmtpErrors'
import { ValidateAccountErrors } from '@auth/domain/errors/validateAccountErrors'

interface ISendValidationCodeUseCaseInput {
  email: string
}

export type TSendValidationCodeUseCaseOutput = Either<
  ValidateAccountErrors.UserNotFound | ValidateAccountErrors.UserAlreadyValidated | SmtpError,
  Result<{
    message: string
    success: boolean
  }>
>

@Injectable()
export class SendValidateAccountCodeUseCase
  implements
    UseCaseContract<ISendValidationCodeUseCaseInput, TSendValidationCodeUseCaseOutput>
{
  constructor(
    private readonly userRepository: UserRepositoryContract,
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract,
    private readonly validateAccountMailer: ValidateAccountMailerUseCase
  ) {}

  async resolve({
    email
  }: ISendValidationCodeUseCaseInput): Promise<TSendValidationCodeUseCaseOutput> {
    const user = await this.userRepository.findByEmail(email)
    if (user) {
      if(user.isVerified) {
        return left(new ValidateAccountErrors.UserAlreadyValidated())
      }

      const sendedValidationCode =
        await this.verificationCodeRepository.findByNotExpired(
          user.id,
          VerificationCodeType.EMAIL_VERIFICATION
        ) // pega o ultimo codigo de validação não expirado e apenas re-envia
      let verificationCode: VerificationCodeEntity

      if (sendedValidationCode) {
        verificationCode = sendedValidationCode
      } else {
        verificationCode = new VerificationCodeEntity({
          userId: user.id,
          used: false,
          expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 48), // 48 horas, 2 dias,
          type: VerificationCodeType.EMAIL_VERIFICATION
        })
        await this.verificationCodeRepository.create(verificationCode)
      }

      const result = await this.validateAccountMailer.resolve({
        to: email,
        code: verificationCode.code
      })

      if (result.isLeft()) {
        return left(result.value)
      }
      
      return right(
        Result.ok({
          message: 'Email enviado com sucesso',
          success: true
        })
      )
    }
    return left(new ValidateAccountErrors.UserNotFound())
  }
}
