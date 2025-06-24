import { Query } from '@nestjs/cqrs'

import { UserRepositoryContract } from '@user/domain/contracts/repositories/user-repository.contract'
import { UserEntity } from '@user/domain/entities/user.entity'

export class FindUserQuery extends Query<UserEntity | null> {
  constructor(public readonly filter: UserRepositoryContract.TUserFilter) {
    super()
  }
}
