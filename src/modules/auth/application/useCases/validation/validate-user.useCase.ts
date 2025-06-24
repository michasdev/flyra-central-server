import { Inject } from '@nestjs/common'
import { QueryBus } from '@nestjs/cqrs'
import { compare } from 'bcrypt'

import { UseCaseContract } from '@shared/domain/contracts'
import { left, right } from '@shared/domain/core'

import { ValidateUserErrors } from '@auth/application/errors/validate-user.errors'

import { FindUserQuery } from '@user/application/queries/find-user.query'
import { UserEntity } from '@user/domain/entities/user.entity'

type Errors =
  | ValidateUserErrors.InvalidCredentials
  | ValidateUserErrors.UserNotValidated

export class ValidateUserUseCase
  implements
    UseCaseContract<
      ValidateUserUseCase.Input,
      ValidateUserUseCase.Output,
      Errors
    >
{
  constructor(
    @Inject('QUERY_BUS')
    private readonly queryBus: QueryBus<FindUserQuery>,
  ) {}

  async resolve({
    email,
    password,
  }: UseCaseContract.toInput<ValidateUserUseCase.Input>): UseCaseContract.toResult<
    ValidateUserUseCase.Output,
    Errors
  > {
    const user = await this.queryBus.execute(new FindUserQuery({ email }))
    if (user) {
      if (!user.isVerified) {
        return left(new ValidateUserErrors.UserNotValidated())
      }

      const matchPassword = await compare(password, user.password)
      if (matchPassword) {
        return right({
          message: 'User validated successfully',
          success: true,
          user,
        })
      }
    }
    return left(new ValidateUserErrors.InvalidCredentials())
  }
}

export namespace ValidateUserUseCase {
  export const PROVIDER = Symbol('ValidateUserUseCase')

  export type Input = {
    email: string
    password: string
  }

  export type Output = {
    message: string
    success: boolean
    user: UserEntity
  }
}
