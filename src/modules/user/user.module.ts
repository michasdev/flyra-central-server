import { Module } from '@nestjs/common'

import { SharedModule } from '@shared/shared.module'

import { IUserRepositoryContract } from '@user/domain/contracts/repositories/user-repository.contract'
import { UserMapper } from '@user/infra/database/mappers/user.mapper'
import { UserRepository } from '@user/infra/database/repositories/user.repository'

const databaseProviders = [
  {
    provide: UserMapper.PROVIDER,
    useClass: UserMapper,
  },
  {
    provide: IUserRepositoryContract.USER_REPOSITORY_INJECTOR,
    useClass: UserRepository,
  },
]

@Module({
  imports: [SharedModule],
  controllers: [],
  providers: [...databaseProviders],
})
export class UserModule {}
