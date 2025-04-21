import { Module } from '@nestjs/common'
import { CqrsModule } from '@nestjs/cqrs'

import { SharedModule } from '@shared/shared.module'

import { FindUserHandler } from '@user/application/handlers/find-user.handler'
import { UpdateUserHandler } from '@user/application/handlers/update-user.handler'
import { UserMapper } from '@user/infra/database/mappers/user.mapper'
import { UserRepository } from '@user/infra/database/repositories/user.repository'

import { UserRepositoryContract } from './domain/contracts/repositories/user-repository.contract'

@Module({
  imports: [SharedModule, CqrsModule],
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
    FindUserHandler,
    UpdateUserHandler,
  ],
  exports: [
    {
      provide: UserRepositoryContract.REPOSITORY_INJECTOR,
      useClass: UserRepository,
    },
  ],
})
export class UserModule {}
