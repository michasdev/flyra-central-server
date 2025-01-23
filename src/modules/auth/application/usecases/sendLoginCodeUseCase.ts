import { IUseCaseContract } from '@shared/domain/contracts/useCase.contract'
import { Either, left, Result, right } from '@shared/domain/core'
import { Injectable } from '@nestjs/common'
import { ValidateUserErrors } from '@auth/domain/errors/validateUserErrors'
import { UserEntity } from '@user/domain/entities/userEntity'
import { UserRepositoryContract } from '@user/domain/contracts/userRepository.contract'
import { compare } from 'bcrypt'
import { VerificationCodeEntity, VerificationCodeType } from '@auth/domain/entities/verificationCodeEntity'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verificationCodeRepository.contract'
import { LoginCodeMailerUseCase } from '@mailer/application/usecases/loginCodeMailerUseCase'

interface ISendAuthLoginCodeUseCaseInput {
  email: string
}

export type TSendAuthLoginCodeUseCaseOutput = Either<
  ValidateUserErrors.InvalidCredentials | ValidateUserErrors.UserNotFound,
  Result<UserEntity>
>

@Injectable()
export class SendAuthLoginCodeUseCase
  implements
    IUseCaseContract<
      ISendAuthLoginCodeUseCaseInput,
      TSendAuthLoginCodeUseCaseOutput
    >
{
  constructor(private readonly userRepository: UserRepositoryContract,
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract,
    private readonly loginCodeMailer: LoginCodeMailerUseCase
  ) {}

  async run({
    email
  }: ISendAuthLoginCodeUseCaseInput): Promise<TSendAuthLoginCodeUseCaseOutput> {
    const user = await this.userRepository.findByEmail(email)
    if (user) {
      const loginCode = new VerificationCodeEntity({
        userId: user.id,
        used: false,
        expiresAt: new Date(Date.now() + 1000 * 60 * 15), // 15 minutes,
        type: VerificationCodeType.LOGIN_CODE
      })
      
      await this.verificationCodeRepository.create(loginCode)
      const result = await this.loginCodeMailer.run({ to: email })
    }
    return left(new ValidateUserErrors.InvalidCredentials())
  }
}
