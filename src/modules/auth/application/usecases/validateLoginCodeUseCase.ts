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
import { LoginCodeErrors } from '@auth/domain/errors/loginCodeErrors'
import { UserEntity } from '@user/domain/entities/userEntity'
import { SignInUseCase } from '@auth/application/usecases/signInUseCase'

interface IValidateLoginCodeUseCaseInput {
  email: string
  code: string
}

export type TValidateLoginCodeUseCaseOutput = Either<
  | LoginCodeErrors.InvalidOrExpiredCode
  | LoginCodeErrors.UserNotValidated
  | LoginCodeErrors.UserNotFound,
  Result<{
    message: string
    success: boolean
    user: UserEntity
    token: string
  }>
>

@Injectable()
export class ValidateLoginCodeUseCase
  implements
    IUseCaseContract<
      IValidateLoginCodeUseCaseInput,
      TValidateLoginCodeUseCaseOutput
    >
{
  constructor(
    private readonly userRepository: UserRepositoryContract,
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract,
    private readonly signInUseCase: SignInUseCase
  ) {}

  async run({
    email,
    code
  }: IValidateLoginCodeUseCaseInput): Promise<TValidateLoginCodeUseCaseOutput> {
    const user = await this.userRepository.findByEmail(email)
    if (user) {
      if (!user.isVerified) {
        return left(new ValidateUserErrors.UserNotValidated())
      }

      const verificationCode = await this.verificationCodeRepository.findByCode(
        code,
        VerificationCodeType.LOGIN_CODE,
        user.id
      )
      if (!verificationCode || verificationCode.used) {
        return left(new LoginCodeErrors.InvalidOrExpiredCode())
      }

      const toUpdateInfo = new VerificationCodeEntity(
        {
          ...verificationCode,
          code: verificationCode.code,
          used: true,
          userId: verificationCode.userId,
          type: verificationCode.type,
          expiresAt: verificationCode.expiresAt
        },
        { id: verificationCode.id }
      )

      await this.verificationCodeRepository.update(toUpdateInfo)
      const signInResult = await this.signInUseCase.run({ user })
      if (signInResult.isRight()) {
        const result = signInResult.value.getResult()
        return right(Result.ok(result))
      }
    }
    return left(new LoginCodeErrors.UserNotFound())
  }
}
