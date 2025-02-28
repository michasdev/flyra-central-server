import { UseCaseContract } from '@shared/domain/contracts/services/useCase.contract'
import { Either, left, Result, right } from '@shared/domain/core'
import { Injectable } from '@nestjs/common'
import { ValidateUserErrors } from '@auth/domain/errors/validateUserErrors'
import { UserEntity } from '@user/domain/entities/userEntity'
import { UserRepositoryContract } from '@user/domain/contracts/userRepository.contract'
import { compare } from 'bcrypt'
import { SendValidateAccountCodeUseCase } from '@auth/application/usecases/sendValidateAccountCodeUseCase'

interface IValidateUserUseCaseInput {
  email: string
  password: string
}

export type TValidateUserUseCaseOutput = Either<
  ValidateUserErrors.InvalidCredentials | ValidateUserErrors.UserNotValidated,
  Result<UserEntity>
>

@Injectable()
export class ValidateUserUseCase
  implements
    UseCaseContract<IValidateUserUseCaseInput, TValidateUserUseCaseOutput>
{
  constructor(
    private readonly userRepository: UserRepositoryContract,
    private readonly sendValidateAccountCodeUseCase: SendValidateAccountCodeUseCase
  ) {}

  async resolve({
    email,
    password
  }: IValidateUserUseCaseInput): Promise<TValidateUserUseCaseOutput> {
    const user = await this.userRepository.findByEmail(email)
    if (user) {
      if (!user.isVerified) {
        await this.sendValidateAccountCodeUseCase.resolve({ email: user.email })
        return left(new ValidateUserErrors.UserNotValidated())
      }
      const matchPassword = await compare(password, user.password)
      if (matchPassword) {
        return right(Result.ok(user))
      }
    }
    return left(new ValidateUserErrors.InvalidCredentials())
  }
}
