import { UseCaseContract } from '@shared/domain/contracts/services/useCase.contract'
import { Either, Result, left, right } from '@shared/domain/core'
import { HttpStatus, Injectable } from '@nestjs/common'
import { UserRepositoryContract } from '@user/domain/contracts/userRepository.contract'
import { UserEntity } from '@user/domain/entities/userEntity'
import { Role } from '@shared/constants/enums/rolesEnum'
import { FindUserErrors } from '@user/domain/errors/findUserErrors'

interface IFindUserUseCaseInput {
  id: string
}

type TFindUserUseCaseOutput = Either<
  FindUserErrors.UserNotFound,
  Result<{
    message: string
    success: boolean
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
export class FindUserUseCase
  implements UseCaseContract<IFindUserUseCaseInput, TFindUserUseCaseOutput>
{
  constructor(private readonly userRepository: UserRepositoryContract) {}

  async resolve(data: IFindUserUseCaseInput): Promise<TFindUserUseCaseOutput> {
    const userData = await this.userRepository.findById(data.id)
    if (!userData) {
      return left(new FindUserErrors.UserNotFound())
    }

    const user = new UserEntity({
      email: userData.email,
      name: userData.name,
      password: userData.password,
      organizationId: userData.organizationId,
      role: userData.role,
      isVerified: userData.isVerified
    })

    return right(
      Result.ok({
        message: 'User founded',
        success: true,
        user
      }),
      HttpStatus.CREATED
    )
  }
}
