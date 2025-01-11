import { IUseCaseContract } from '@/shared/domain/contracts/useCase.contract'
import { Either, Result, left, right } from '@/shared/domain/core'
import { HttpStatus, Injectable } from '@nestjs/common'
import { UserRepositoryContract } from '../../contracts/userRepository.contract'
import { UserEntity, UserRole } from '../../entities/userEntity'
import { hash } from 'bcrypt'
interface ICreateUserUseCaseInput {
  name: string
  email: string
  password: string
  organizationId: string
  role?: UserRole
}

type TCreateUserUseCaseOutput = Either<
  Error,
  Result<{
    message: string
    user: {
      id: string
      name: string
      email: string
      role: UserRole
      organizationId: string
    }
  }>
>

@Injectable()
export class CreateUserUseCase
  implements IUseCaseContract<ICreateUserUseCaseInput, TCreateUserUseCaseOutput>
{
  constructor(private readonly userRepository: UserRepositoryContract) {}

  async run(data: ICreateUserUseCaseInput): Promise<TCreateUserUseCaseOutput> {
    const userExists = await this.userRepository.findByEmail(data.email)
    if (userExists) {
      return left(new Error('User already exists'))
    }
    const user = new UserEntity({
      email: data.email,
      name: data.name,
      password: await hash(data.password, 10),
      organizationId: data.organizationId,
      role: data.role ?? UserRole.USER
    })

    await this.userRepository.create(user)

    return right(
      Result.ok({
        message: 'User created successfully',
        user
      }),
      HttpStatus.CREATED
    )
  }
}
