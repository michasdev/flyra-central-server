import { UseCaseContract } from '@shared/domain/contracts/services/useCase.contract'
import { Either, Result, left, right } from '@shared/domain/core'
import { HttpStatus, Injectable } from '@nestjs/common'
import { UserRepositoryContract } from '@user/domain/contracts/userRepository.contract'
import { UserEntity } from '@user/domain/entities/userEntity'
import { hash } from 'bcrypt'
import { CreateUserErrors } from '@user/domain/errors/createUserErrors'
import { Role } from '@shared/constants/enums/rolesEnum'

interface ICreateUserUseCaseInput {
  name: string
  email: string
  password: string
  organizationId: string
  role: Role
}

type TCreateUserUseCaseOutput = Either<
  CreateUserErrors.UserAlreadyExists,
  Result<{
    message: string,
    success: boolean,
    user: {
      id: string
      name: string
      email: string
      role: Role
      organizationId: string
      isVerified: boolean
    }
  }>
>

@Injectable()
export class CreateUserUseCase
  implements UseCaseContract<ICreateUserUseCaseInput, TCreateUserUseCaseOutput>
{
  constructor(private readonly userRepository: UserRepositoryContract) {}

  async resolve(data: ICreateUserUseCaseInput): Promise<TCreateUserUseCaseOutput> {
    const userExists = await this.userRepository.findByEmail(data.email)
    if (userExists) {
      return left(new CreateUserErrors.UserAlreadyExists())
    }
    const user = new UserEntity({
      email: data.email,
      name: data.name,
      password: await hash(data.password, 10),
      organizationId: data.organizationId,
      role: data.role,
      isVerified: false
    })

    await this.userRepository.create(user)

    return right(
      Result.ok({
        message: 'User created successfully',
        success: true,
        user
      }),
      HttpStatus.CREATED
    )
  }
}
