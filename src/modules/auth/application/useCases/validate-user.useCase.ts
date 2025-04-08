import { Inject } from '@nestjs/common'
import { compare } from 'bcrypt'

import { UseCaseContract } from '@shared/domain/contracts'
import { left, right } from '@shared/domain/core'

import { ValidateUserErrors } from '@auth/application/errors/validate-user.errors'

import { UserRepositoryContract } from '@user/domain/contracts/repositories/user-repository.contract'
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
    @Inject(UserRepositoryContract.REPOSITORY_INJECTOR)
    private readonly userRepository: UserRepositoryContract,
  ) {}

  async resolve({
    email,
    password,
  }: UseCaseContract.toInput<ValidateUserUseCase.Input>): UseCaseContract.toResult<
    ValidateUserUseCase.Output,
    Errors
  > {
    const user = await this.userRepository.find({ email })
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
