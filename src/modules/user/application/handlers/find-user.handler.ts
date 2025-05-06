import { Inject } from '@nestjs/common'
import { QueryHandler, IQueryHandler } from '@nestjs/cqrs'

import { FindUserQuery } from '@user/application/queries/find-user.query'
import { UserRepositoryContract } from '@user/domain/contracts/repositories/user-repository.contract'

@QueryHandler(FindUserQuery)
export class FindUserHandler implements IQueryHandler<FindUserQuery> {
  constructor(
    @Inject(UserRepositoryContract.REPOSITORY_INJECTOR)
    private readonly userRepository: UserRepositoryContract,
  ) {}

  async execute(query: FindUserQuery) {
    const user = await this.userRepository.find(query.filter)
    return user
  }
}
