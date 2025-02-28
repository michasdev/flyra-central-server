import { UseCaseContract } from '@shared/domain/contracts/services/useCase.contract'
import { Either, left, Result, right } from '@shared/domain/core'
import { Injectable } from '@nestjs/common'
import { ValidateUserErrors } from '@auth/domain/errors/validateUserErrors'
import { UserRepositoryContract } from '@user/domain/contracts/userRepository.contract'
import { VerificationCodeType } from '@auth/domain/entities/verificationCodeEntity'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verificationCodeRepository.contract'
import { ResetPasswordErrors } from '@auth/domain/errors/resetPasswordErrors'
import { UserEntity } from '@user/domain/entities/userEntity'

type Errors =
  | ResetPasswordErrors.InvalidOrExpiredCode
  | ResetPasswordErrors.UserNotValidated
  | ResetPasswordErrors.UserNotFound

@Injectable()
export class ResetPasswordUseCase
  implements
    UseCaseContract<ResetPasswordUseCase.Input, ResetPasswordUseCase.Output>
{
  constructor(
    private readonly userRepository: UserRepositoryContract,
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract
  ) {}

  async resolve({
    code,
    newPassword
  }: ResetPasswordUseCase.Input): UseCaseContract.toResult<
    ResetPasswordUseCase.Output,
    Errors
  > {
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

export namespace ResetPasswordUseCase {
  export const PROVIDER = Symbol('ResetPasswordUseCase')

  export type Input = {
    code: string
    newPassword: string
  }

  export type Output = Either<
    Errors,
    Result<{
      message: string
      success: boolean
      user: UserEntity
      token: string
    }>
  >
}
