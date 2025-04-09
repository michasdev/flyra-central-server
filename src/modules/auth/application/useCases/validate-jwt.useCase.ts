import { Inject } from '@nestjs/common'
import { QueryBus } from '@nestjs/cqrs'

import { UseCaseContract } from '@shared/domain/contracts'
import { left, right } from '@shared/domain/core'

import { ValidateJwtErrors } from '@auth/application/errors/validate-jwt.errors'
import { AuthTokenRepositoryContract } from '@auth/domain/contracts/auth-token-repository.contract'

import { FindUserQuery } from '@user/application/queries/find-user.query'
import { UserEntity } from '@user/domain/entities/user.entity'

type Errors =
  | ValidateJwtErrors.InvalidToken
  | ValidateJwtErrors.UserNotValidated
  | ValidateJwtErrors.UserNotValidated

export class ValidateJwtUseCase
  implements
    UseCaseContract<ValidateJwtUseCase.Input, ValidateJwtUseCase.Output, Errors>
{
  constructor(
    @Inject('QUERY_BUS')
    private readonly queryBus: QueryBus<FindUserQuery>,
    @Inject(AuthTokenRepositoryContract.REPOSITORY_INJECTOR)
    private readonly authTokenRepository: AuthTokenRepositoryContract,
  ) {}

  async resolve({
    token,
    userId,
  }: UseCaseContract.toInput<ValidateJwtUseCase.Input>): UseCaseContract.toResult<
    ValidateJwtUseCase.Output,
    Errors
  > {
    const user = await this.queryBus.execute(new FindUserQuery({ id: userId }))
    if (user) {
      if (!user.isVerified) {
        return left(new ValidateJwtErrors.UserNotValidated())
      }
      const authToken = await this.authTokenRepository.findByToken(token)
      if (authToken && authToken.userId === userId) {
        if (authToken.isRevoked || authToken.expiresAt < new Date()) {
          return left(new ValidateJwtErrors.InvalidToken())
        }
        return right({
          message: 'User validated successfully',
          success: true,
          user,
        })
      }
      return left(new ValidateJwtErrors.InvalidToken())
    }
    return left(new ValidateJwtErrors.UserNotFound())
  }
}

export namespace ValidateJwtUseCase {
  export const PROVIDER = Symbol('ValidateJwtUseCase')

  export type Input = {
    token: string
    userId: string
  }

  export type Output = {
    message: string
    success: boolean
    user: UserEntity
  }
}
