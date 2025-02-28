import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verificationCodeRepository.contract'
import { ValidateAccountErrors } from '@auth/domain/errors/validateAccountErrors'
import { Injectable } from '@nestjs/common'
import {
  VerificationCodeType
} from '@auth/domain/entities/verificationCodeEntity'
import { UseCaseContract } from '@shared/domain/contracts/services/useCase.contract'
import { Either, left, Result, right } from '@shared/domain/core'
import { UserRepositoryContract } from '@user/domain/contracts/userRepository.contract'
import { SendValidateAccountCodeUseCase } from '@auth/application/usecases/sendValidateAccountCodeUseCase'

interface IValidateAccountCodeUseCaseInput {
  code: string
  newPassword: string
}

export type TValidateAccountCodeUseCaseOutput = Either<
  | ValidateAccountErrors.UserNotFound
  | ValidateAccountErrors.UserAlreadyValidated,
  Result<{
    message: string
    success: boolean
  }>
>

@Injectable()
export class ValidateAccountCodeUseCase
  implements
    UseCaseContract<
      IValidateAccountCodeUseCaseInput,
      TValidateAccountCodeUseCaseOutput
    >
{
  constructor(
    private readonly userRepository: UserRepositoryContract,
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract,
    private readonly sendValidateAccountCodeUseCase: SendValidateAccountCodeUseCase
  ) {}

  async resolve({
    code,
    newPassword
  }: IValidateAccountCodeUseCaseInput): Promise<TValidateAccountCodeUseCaseOutput> {
    const verificationCode = await this.verificationCodeRepository.findByCode(
      code,
      VerificationCodeType.EMAIL_VERIFICATION
    )

    if (!verificationCode || verificationCode.used) {
      return left(new ValidateAccountErrors.InvalidOrExpiredCode())
    }

    const user = await this.userRepository.findById(verificationCode.userId)
    if (user) {
      if (user.isVerified) {
        await this.sendValidateAccountCodeUseCase.resolve({ email: user.email })
        return left(new ValidateAccountErrors.UserAlreadyValidated())
      }
      
      
      verificationCode.used = true
      user.isVerified = true
      user.password = newPassword
      await this.verificationCodeRepository.update(verificationCode)
      await this.userRepository.update(user)
      return right(
        Result.ok({
          message:
            'Conta validada com sucesso! Agora você já pode fazer seu login.',
          success: true
        })
      )
    }
    return left(new ValidateAccountErrors.UserNotFound())
  }
}
