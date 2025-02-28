import { UseCaseContract } from '@shared/domain/contracts/services/useCase.contract'
import { Either, left, Result, right } from '@shared/domain/core'
import { Injectable } from '@nestjs/common'
import { UserRepositoryContract } from '@user/domain/contracts/userRepository.contract'
import {
  VerificationCodeEntity,
  VerificationCodeType
} from '@auth/domain/entities/verificationCodeEntity'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verificationCodeRepository.contract'
import { LoginCodeMailerUseCase } from '@mailer/application/usecases/loginCodeMailerUseCase'
import { SmtpError } from '@mailer/domain/errors/gmailSmtpErrors'
import { LoginCodeErrors } from '@auth/domain/errors/loginCodeErrors'

interface ISendLoginCodeUseCaseInput {
  email: string
}

export type TSendLoginCodeUseCaseOutput = Either<
  LoginCodeErrors.UserNotFound | LoginCodeErrors.UserNotValidated | SmtpError,
  Result<{
    message: string
    success: boolean
  }>
>

@Injectable()
export class SendLoginCodeUseCase
  implements
    UseCaseContract<ISendLoginCodeUseCaseInput, TSendLoginCodeUseCaseOutput>
{
  constructor(
    private readonly userRepository: UserRepositoryContract,
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract,
    private readonly loginCodeMailer: LoginCodeMailerUseCase
  ) {}

  async resolve({
    email
  }: ISendLoginCodeUseCaseInput): Promise<TSendLoginCodeUseCaseOutput> {
    const user = await this.userRepository.findByEmail(email)
    if (user) {
      if(!user.isVerified) {
        return left(new LoginCodeErrors.UserNotValidated())
      }

      const sendedLoginCode =
        await this.verificationCodeRepository.findByNotExpired(
          user.id,
          VerificationCodeType.LOGIN_CODE
        ) // pega o ultimo codigo de login não expirado e apenas re-envia
      let loginCode: VerificationCodeEntity

      if (sendedLoginCode) {
        loginCode = sendedLoginCode
      } else {
        loginCode = new VerificationCodeEntity({
          userId: user.id,
          used: false,
          expiresAt: new Date(Date.now() + 1000 * 60 * 15), // 15 minutes,
          type: VerificationCodeType.LOGIN_CODE
        })
        await this.verificationCodeRepository.create(loginCode)
      }

      const result = await this.loginCodeMailer.resolve({
        to: email,
        code: loginCode.code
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
    return left(new LoginCodeErrors.UserNotFound())
  }
}
