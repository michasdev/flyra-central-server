import { Module } from '@nestjs/common'

import { SharedModule } from '@shared/shared.module'

import { UserMapper } from '@user/infra/database/mappers/user.mapper'
import { UserRepository } from '@user/infra/database/repositories/user.repository'

import { UserRepositoryContract } from './domain/contracts/repositories/user-repository.contract'

@Module({
  imports: [SharedModule],
  controllers: [],
  providers: [
    {
      provide: UserMapper.PROVIDER,
      useClass: UserMapper,
    },
    {
      provide: UserRepositoryContract.REPOSITORY_INJECTOR,
      useClass: UserRepository,
    },
  ],
  exports: [
    {
      provide: UserRepositoryContract.REPOSITORY_INJECTOR,
      useClass: UserRepository,
    },
  ],
})
export class UserModule {}
