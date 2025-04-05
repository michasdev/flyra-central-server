import { Inject, Injectable } from '@nestjs/common'
import { EventBus } from '@nestjs/cqrs'

import { UseCaseContract } from '@shared/domain/contracts'
import { left, right } from '@shared/domain/core'

import { LoginCodeErrors } from '@auth/application/errors/login-code.errors'
import { LoginCodeGeneratedEvent } from '@auth/application/events/login-code-generate.event'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import { VerificationCodeEntity } from '@auth/domain/entities/verification-code.entity'
import { EVerificationCodeType } from '@auth/domain/enums/verification-code-type.enum'

import { UserRepositoryContract } from '@user/domain/contracts/repositories/user-repository.contract'

type Errors =
  | LoginCodeErrors.InvalidOrExpiredCode
  | LoginCodeErrors.UserNotValidated
  | LoginCodeErrors.UserNotFound

@Injectable()
export class SendLoginCodeUseCase
  implements
    UseCaseContract<
      SendLoginCodeUseCase.Input,
      SendLoginCodeUseCase.Output,
      Errors
    >
{
  constructor(
    @Inject(UserRepositoryContract.REPOSITORY_INJECTOR)
    private readonly userRepository: UserRepositoryContract,
    @Inject(VerificationCodeRepositoryContract.REPOSITORY_INJECTOR)
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract,
    @Inject('EVENT_BUS')
    private readonly eventBus: EventBus,
  ) {}

  async resolve({
    email,
  }: UseCaseContract.toInput<SendLoginCodeUseCase.Input>): UseCaseContract.toResult<
    SendLoginCodeUseCase.Output,
    Errors
  > {
    const user = await this.userRepository.find({ email })
    if (user) {
      if (!user.isVerified) {
        return left(new LoginCodeErrors.UserNotValidated())
      }

      const sendedLoginCode =
        await this.verificationCodeRepository.findByNotExpired(
          user.id,
          EVerificationCodeType.LOGIN_CODE,
        ) // pega o ultimo codigo de login não expirado e apenas re-envia
      let loginCode: VerificationCodeEntity

      if (sendedLoginCode) {
        loginCode = sendedLoginCode
      } else {
        loginCode = new VerificationCodeEntity({
          id: crypto.randomUUID(),
          createdAt: new Date(),
          updatedAt: new Date(),
          code: VerificationCodeEntity.generateCode(),
          userId: user.id,
          used: false,
          expiresAt: new Date(Date.now() + 1000 * 60 * 15), // 15 minutes,
          type: EVerificationCodeType.LOGIN_CODE,
        })
        await this.verificationCodeRepository.upsert(loginCode)
      }

      this.eventBus.publish(
        new LoginCodeGeneratedEvent(user.id, email, loginCode.code),
      )

      return right({
        message: 'Email enviado com sucesso',
        success: true,
      })
    }
    return left(new LoginCodeErrors.UserNotFound())
  }
}

export namespace SendLoginCodeUseCase {
  export const PROVIDER = Symbol('SendLoginCodeUseCase')

  export type Input = {
    email: string
  }

  export type Output = {
    message: string
    success: boolean
  }
}
