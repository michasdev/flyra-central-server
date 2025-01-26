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
import { LoginCodeMailerUseCase } from '@mailer/application/usecases/loginCodeMailerUseCase'
import { LoginCodeErrors } from '@auth/domain/errors/loginCodeErrors'
import { UserEntity } from '@user/domain/entities/userEntity'

interface IValidateLoginCodeUseCaseInput {
  email: string
  code: string
}

export type TValidateLoginCodeUseCaseOutput = Either<
  | LoginCodeErrors.InvalidOrExpiredCode
  | LoginCodeErrors.UserNotValidated
  | LoginCodeErrors.UserNotFound,
  Result<UserEntity>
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
    private readonly loginCodeMailer: LoginCodeMailerUseCase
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

      return right(Result.ok(user))
    }
    return left(new LoginCodeErrors.UserNotFound())
  }
}
