import { Inject } from '@nestjs/common'
import { CommandBus, QueryBus } from '@nestjs/cqrs'

import { UseCaseContract } from '@shared/domain/contracts'
import { left, right } from '@shared/domain/core'

import { ResetPasswordCommand } from '@auth/application/commands/reset-password.command'
import { SignInCommand } from '@auth/application/commands/sign-in.command'
import { CommonAuthErrors } from '@auth/application/errors/common.errors'
import { SignInUseCase } from '@auth/application/useCases/validation/sign-in.useCase'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import {
  TVerificationCodeEntityProps,
  VerificationCodeEntity,
} from '@auth/domain/entities/verification-code.entity'
import { EVerificationCodeType } from '@auth/domain/enums/verification-code-type.enum'

import { FindUserQuery } from '@user/application/queries/find-user.query'

type Errors =
  | CommonAuthErrors.InvalidOrExpiredCode
  | CommonAuthErrors.UserNotFound
  | CommonAuthErrors.UserNotValidated

export class ValidateOTPLoginUseCase
  implements
    UseCaseContract<
      ValidateOTPLoginUseCase.Input,
      ValidateOTPLoginUseCase.Output,
      Errors
    >
{
  constructor(
    @Inject(VerificationCodeRepositoryContract.REPOSITORY_INJECTOR)
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract,
    @Inject('QUERY_BUS')
    private readonly queryBus: QueryBus<FindUserQuery>,
    @Inject('COMMAND_BUS')
    private readonly commandBus: CommandBus<
      ResetPasswordCommand | SignInCommand
    >,
  ) {}

  async resolve({
    code,
    email,
  }: ValidateOTPLoginUseCase.Input): UseCaseContract.toResult<
    ValidateOTPLoginUseCase.Output,
    Errors
  > {
    const user = await this.queryBus.execute(new FindUserQuery({ email }))
    if (user) {
      if (!user.isVerified) {
        this.commandBus.execute(new ResetPasswordCommand(user.email, 'set'))
        return left(new CommonAuthErrors.UserNotValidated())
      }
      const verificationCode =
        await this.verificationCodeRepository.findByNotExpired(
          user.id,
          EVerificationCodeType.LOGIN_CODE,
        )

      if (
        verificationCode &&
        !verificationCode.isExpired() &&
        !verificationCode.used &&
        verificationCode.code === code
      ) {
        const verificationCodeEntity = new VerificationCodeEntity({
          ...verificationCode.getPropsCopy(),
          used: true,
        } as TVerificationCodeEntityProps)

        await this.verificationCodeRepository.upsert(verificationCodeEntity)
        const signInResult = await this.commandBus.execute(
          new SignInCommand(user),
        )
        return right(signInResult)
      }
      return left(new CommonAuthErrors.InvalidOrExpiredCode())
    }
    return left(new CommonAuthErrors.UserNotFound())
  }
}

export namespace ValidateOTPLoginUseCase {
  export const PROVIDER = Symbol('ValidateOTPLoginUseCase')

  export type Input = {
    code: string
    email: string
  }

  export type Output = SignInUseCase.Output
}
