import { Inject } from '@nestjs/common'
import { EventBus, QueryBus } from '@nestjs/cqrs'

import { ENVIRONMENT } from '@main/env/environment'

import { UseCaseContract } from '@shared/domain/contracts'
import { left, right } from '@shared/domain/core'

import { CommonAuthErrors } from '@auth/application/errors/common.errors'
import { ResetPasswordEvent } from '@auth/application/events/reset-password.event'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import { VerificationCodeEntity } from '@auth/domain/entities/verification-code.entity'
import { EVerificationCodeType } from '@auth/domain/enums/verification-code-type.enum'

import { FindUserQuery } from '@user/application/queries/find-user.query'

type Errors =
  | CommonAuthErrors.InvalidOrExpiredCode
  | CommonAuthErrors.UserNotValidated
  | CommonAuthErrors.UserNotFound

export class SendResetPasswordCodeUseCase
  implements
    UseCaseContract<
      SendResetPasswordCodeUseCase.Input,
      SendResetPasswordCodeUseCase.Output,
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
  ) {}

  async resolve({
    email,
    type,
  }: UseCaseContract.toInput<SendResetPasswordCodeUseCase.Input>): UseCaseContract.toResult<
    SendResetPasswordCodeUseCase.Output,
    Errors
  > {
    const user = await this.queryBus.execute(new FindUserQuery({ email }))
    if (user) {
      if (!user.isVerified) {
        type = 'set'
      }

      const alreadySendedCode =
        await this.verificationCodeRepository.findByNotExpired(
          user.id,
          EVerificationCodeType.PASSWORD_RECOVERY,
        )
      let resetCode: VerificationCodeEntity

      if (alreadySendedCode) {
        resetCode = alreadySendedCode
      } else {
        resetCode = new VerificationCodeEntity({
          id: crypto.randomUUID(),
          createdAt: new Date(),
          updatedAt: new Date(),
          code: crypto.randomUUID(),
          userId: user.id,
          used: false,
          expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 1 dia,
          type: EVerificationCodeType.PASSWORD_RECOVERY,
        })
        await this.verificationCodeRepository.upsert(resetCode)
      }

      const link = `${ENVIRONMENT.WEB.RESET_PASSWORD_URL}?code=${resetCode.code}&email=${email}&type=${type}`

      this.eventBus.publish(new ResetPasswordEvent(user.id, email, link))

      return right({
        message: 'Email enviado com sucesso',
        success: true,
      })
    }
    return left(new CommonAuthErrors.UserNotFound())
  }
}

export namespace SendResetPasswordCodeUseCase {
  export const PROVIDER = Symbol('SendResetPasswordCodeUseCase')

  export type Input = {
    email: string
    type: 'set' | 'reset'
  }

  export type Output = {
    message: string
    success: boolean
  }
}
