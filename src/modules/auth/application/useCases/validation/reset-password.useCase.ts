import { Inject } from '@nestjs/common'
import { CommandBus, QueryBus } from '@nestjs/cqrs'
import { hash } from 'bcrypt'

import { UseCaseContract } from '@shared/domain/contracts'
import { left, right } from '@shared/domain/core'

import { CommonAuthErrors } from '@auth/application/errors/common.errors'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import {
  TVerificationCodeEntityProps,
  VerificationCodeEntity,
} from '@auth/domain/entities/verification-code.entity'
import { EVerificationCodeType } from '@auth/domain/enums/verification-code-type.enum'

import { UpdateUserCommand } from '@user/application/commands/update-user.command'
import { FindUserQuery } from '@user/application/queries/find-user.query'
import { TUserEntityProps, UserEntity } from '@user/domain/entities/user.entity'

type Errors =
  | CommonAuthErrors.InvalidOrExpiredCode
  | CommonAuthErrors.UserNotFound
export class ResetPasswordUseCase
  implements
    UseCaseContract<
      ResetPasswordUseCase.Input,
      ResetPasswordUseCase.Output,
      Errors
    >
{
  constructor(
    @Inject(VerificationCodeRepositoryContract.REPOSITORY_INJECTOR)
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract,
    @Inject('QUERY_BUS')
    private readonly queryBus: QueryBus<FindUserQuery>,
    @Inject('COMMAND_BUS')
    private readonly commandBus: CommandBus<UpdateUserCommand>,
  ) {}

  async resolve({
    code,
    password,
  }: ResetPasswordUseCase.Input): UseCaseContract.toResult<
    ResetPasswordUseCase.Output,
    Errors
  > {
    const verificationCode = await this.verificationCodeRepository.findByCode(
      code,
      EVerificationCodeType.PASSWORD_RECOVERY,
    )
    if (
      verificationCode &&
      !verificationCode.used &&
      !verificationCode.isExpired()
    ) {
      const user = await this.queryBus.execute(
        new FindUserQuery({ id: verificationCode.userId }),
      )
      if (user) {
        const userEntity = new UserEntity(
          {
            ...user.getPropsCopy(),
            isVerified: true,
            password: await hash(password, 10),
          } as TUserEntityProps,
          false,
        )
        const verificationCodeEntity = new VerificationCodeEntity(
          {
            ...verificationCode.getPropsCopy(),
            used: true,
          } as TVerificationCodeEntityProps,
          false,
        )

        await this.verificationCodeRepository.upsert(verificationCodeEntity)
        await this.commandBus.execute(new UpdateUserCommand(userEntity))

        return right({
          message: 'Senha alterada com sucesso!',
          success: true,
        })
      }
      return left(new CommonAuthErrors.UserNotFound())
    }
    return left(new CommonAuthErrors.InvalidOrExpiredCode())
  }
}

export namespace ResetPasswordUseCase {
  export const PROVIDER = Symbol('ResetPasswordUseCase')

  export type Input = {
    code: string
    password: string
  }

  export type Output = {
    message: string
    success: boolean
  }
}
