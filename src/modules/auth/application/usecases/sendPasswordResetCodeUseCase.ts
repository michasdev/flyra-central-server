import { UseCaseContract } from '@shared/domain/contracts/services/useCase.contract'
import { Either, left, Result, right } from '@shared/domain/core'
import { Injectable } from '@nestjs/common'
import { UserRepositoryContract } from '@user/domain/contracts/userRepository.contract'
import {
  VerificationCodeEntity,
  VerificationCodeType
} from '@auth/domain/entities/verificationCodeEntity'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verificationCodeRepository.contract'
import { ResetPasswordCodeMailerUseCase } from '@mailer/application/usecases/resetPasswordCodeMailerUseCase'
import { SmtpError } from '@mailer/domain/errors/gmailSmtpErrors'
import { ResetPasswordErrors } from '@auth/domain/errors/resetPasswordErrors'
import { randomUUID } from 'node:crypto'
import { ENVIRONMENT } from '@config/environment'

interface ISendResetPasswordCodeUseCaseInput {
  email: string
}

export type TSendResetPasswordCodeUseCaseOutput = Either<
  | ResetPasswordErrors.UserNotFound
  | ResetPasswordErrors.UserNotValidated
  | SmtpError,
  Result<{
    message: string
    success: boolean
  }>
>

@Injectable()
export class SendResetPasswordCodeUseCase
  implements
    UseCaseContract<
      ISendResetPasswordCodeUseCaseInput,
      TSendResetPasswordCodeUseCaseOutput
    >
{
  constructor(
    private readonly userRepository: UserRepositoryContract,
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract,
    private readonly resetPasswordCodeMailer: ResetPasswordCodeMailerUseCase
  ) {}

  async resolve({
    email
  }: ISendResetPasswordCodeUseCaseInput): Promise<TSendResetPasswordCodeUseCaseOutput> {
    const user = await this.userRepository.findByEmail(email)
    if (user) {
      if (!user.isVerified) {
        return left(new ResetPasswordErrors.UserNotValidated())
      }

      const sendedResetPasswordCode =
        await this.verificationCodeRepository.findByNotExpired(
          user.id,
          VerificationCodeType.PASSWORD_RECOVERY
        ) // pega o ultimo codigo de login não expirado e apenas re-envia
      let resetPasswordCode: VerificationCodeEntity

      if (sendedResetPasswordCode) {
        resetPasswordCode = sendedResetPasswordCode
      } else {
        resetPasswordCode = new VerificationCodeEntity({
          userId: user.id,
          used: false,
          expiresAt: new Date(Date.now() + 1000 * 60 * 15), // 15 minutes,
          type: VerificationCodeType.PASSWORD_RECOVERY,
          code: randomUUID()
        })
        await this.verificationCodeRepository.create(resetPasswordCode)
      }

      const result = await this.resetPasswordCodeMailer.resolve({
        to: email,
        link:
          ENVIRONMENT.WEBSITE.RESET_PASSWORD_URL +
          `?code=${resetPasswordCode.code}`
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
    return left(new ResetPasswordErrors.UserNotFound())
  }
}
