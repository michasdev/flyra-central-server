import { IUseCaseContract } from '@shared/domain/contracts/useCase.contract'
import { Either, left, Result, right } from '@shared/domain/core'
import { Injectable } from '@nestjs/common'
import { ValidateUserErrors } from '@auth/domain/errors/validateUserErrors'
import { UserRepositoryContract } from '@user/domain/contracts/userRepository.contract'
import {
  VerificationCodeEntity,
  VerificationCodeType
} from '@auth/domain/entities/verificationCodeEntity'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verificationCodeRepository.contract'
import { ResetPasswordErrors } from '@auth/domain/errors/resetPasswordErrors'
import { UserEntity } from '@user/domain/entities/userEntity'

interface IResetPasswordUseCaseInput {
  code: string
  newPassword: string
}

export type TResetPasswordUseCaseOutput = Either<
  | ResetPasswordErrors.InvalidOrExpiredCode
  | ResetPasswordErrors.UserNotValidated
  | ResetPasswordErrors.UserNotFound,
  Result<{
    message: string
    success: boolean
    user: UserEntity
    token: string
  }>
>

@Injectable()
export class ResetPasswordUseCase
  implements
    IUseCaseContract<
      IResetPasswordUseCaseInput,
      TResetPasswordUseCaseOutput
    >
{
  constructor(
    private readonly userRepository: UserRepositoryContract,
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract
  ) {}

  async run({
    code,
    newPassword
  }: IResetPasswordUseCaseInput): Promise<TResetPasswordUseCaseOutput> {
    const verificationCode = await this.verificationCodeRepository.findByCode(
      code,
      VerificationCodeType.PASSWORD_RECOVERY
    )
    if (verificationCode && !verificationCode.used) {
      const user = await this.userRepository.findById(verificationCode.userId)
      if (user) {
        if (!user.isVerified) {
          return left(new ValidateUserErrors.UserNotValidated())
        }

        verificationCode.used = true
        user.password = newPassword

        await this.verificationCodeRepository.update(verificationCode)
        await this.userRepository.update(user)
      }
      return left(new ResetPasswordErrors.UserNotFound())
    }
    return left(new ResetPasswordErrors.InvalidOrExpiredCode())
  }
}
