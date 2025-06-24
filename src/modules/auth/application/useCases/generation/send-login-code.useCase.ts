import { Inject } from '@nestjs/common'
import { CommandBus, EventBus, QueryBus } from '@nestjs/cqrs'

import { UseCaseContract } from '@shared/domain/contracts'
import { left, right } from '@shared/domain/core'

import { ResetPasswordCommand } from '@auth/application/commands/reset-password.command'
import { CommonAuthErrors } from '@auth/application/errors/common.errors'
import { LoginCodeGeneratedEvent } from '@auth/application/events/login-code-generated.event'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import { VerificationCodeEntity } from '@auth/domain/entities/verification-code.entity'
import { EVerificationCodeType } from '@auth/domain/enums/verification-code-type.enum'

import { FindUserQuery } from '@user/application/queries/find-user.query'

type Errors =
  | CommonAuthErrors.InvalidOrExpiredCode
  | CommonAuthErrors.UserNotValidated
  | CommonAuthErrors.UserNotFound

export class SendLoginCodeUseCase
  implements
    UseCaseContract<
      SendLoginCodeUseCase.Input,
      SendLoginCodeUseCase.Output,
      Errors
    >
{
  constructor(
    @Inject('QUERY_BUS')
    private readonly queryBus: QueryBus<FindUserQuery>,
    @Inject(VerificationCodeRepositoryContract.REPOSITORY_INJECTOR)
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract,
    @Inject('EVENT_BUS')
    private readonly eventBus: EventBus,
    @Inject('COMMAND_BUS')
    private readonly commandBus: CommandBus<ResetPasswordCommand>,
  ) {}

  async resolve({
    email,
  }: UseCaseContract.toInput<SendLoginCodeUseCase.Input>): UseCaseContract.toResult<
    SendLoginCodeUseCase.Output,
    Errors
  > {
    const user = await this.queryBus.execute(new FindUserQuery({ email }))
    if (user) {
      if (!user.isVerified) {
        this.commandBus.execute(new ResetPasswordCommand(user.email, 'set'))
        return left(new CommonAuthErrors.UserNotValidated())
      }

      const alreadySendedCode =
        await this.verificationCodeRepository.findByNotExpired(
          user.id,
          EVerificationCodeType.LOGIN_CODE,
        ) // pega o ultimo codigo de login não expirado e apenas re-envia
      let loginCode: VerificationCodeEntity

      if (alreadySendedCode) {
        loginCode = alreadySendedCode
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
    return left(new CommonAuthErrors.UserNotFound())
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
