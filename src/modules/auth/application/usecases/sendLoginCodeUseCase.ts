import { IUseCaseContract } from '@shared/domain/contracts/useCase.contract'
import { Either, left, Result, right } from '@shared/domain/core'
import { Injectable } from '@nestjs/common'
import { ValidateUserErrors } from '@auth/domain/errors/validateUserErrors'
import { UserRepositoryContract } from '@user/domain/contracts/userRepository.contract'
import { VerificationCodeEntity, VerificationCodeType } from '@auth/domain/entities/verificationCodeEntity'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verificationCodeRepository.contract'
import { LoginCodeMailerUseCase } from '@mailer/application/usecases/loginCodeMailerUseCase'
import { SmtpError } from '@mailer/domain/errors/gmailSmtpErrors'

interface ISendLoginCodeUseCaseInput {
  email: string
}

export type TSendLoginCodeUseCaseOutput = Either<
  ValidateUserErrors.InvalidCredentials | ValidateUserErrors.UserNotFound | SmtpError,
  Result<{
    message: string
    success: boolean
  }>
>

@Injectable()
export class SendLoginCodeUseCase
  implements
    IUseCaseContract<
      ISendLoginCodeUseCaseInput,
      TSendLoginCodeUseCaseOutput
    >
{
  constructor(private readonly userRepository: UserRepositoryContract,
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract,
    private readonly loginCodeMailer: LoginCodeMailerUseCase
  ) {}

  async run({
    email
  }: ISendLoginCodeUseCaseInput): Promise<TSendLoginCodeUseCaseOutput> {
    const user = await this.userRepository.findByEmail(email)
    if (user) {
      const loginCode = new VerificationCodeEntity({
        userId: user.id,
        used: false,
        expiresAt: new Date(Date.now() + 1000 * 60 * 15), // 15 minutes,
        type: VerificationCodeType.LOGIN_CODE
      })
      
      await this.verificationCodeRepository.create(loginCode)
      const result = await this.loginCodeMailer.run({ to: email, code: "teste" })
      if(result.isLeft()) {
        return left(result.value)
      }
      return right(Result.ok({
        message: 'Email enviado com sucesso',
        success: true
      }))
    }
    return left(new ValidateUserErrors.InvalidCredentials())
  }
}
