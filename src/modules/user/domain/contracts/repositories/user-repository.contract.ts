import { Prisma } from '@prisma/client'

import {
  IFilterInterface,
  IGenericRepositoryContract,
} from '@shared/domain/contracts/gateway/IGenericRepository.contract'

import { UserEntity } from '@user/domain/entities/user.entity'

export abstract class UserRepositoryContract
  implements IGenericRepositoryContract<UserEntity>
{
  abstract find(
    filter: UserRepositoryContract.TUserFilter,
  ): Promise<UserEntity | null>

  abstract findAll(
    filter?: UserRepositoryContract.TUserFilter,
    limit?: number,
  ): Promise<UserEntity[]>

  abstract upsertMany(
    domainObject: UserEntity[],
  ): Promise<{
    totalInsert: number
    totalFailure: { code: string; reason: string }[]
  }>

  abstract upsert(user: UserEntity): Promise<void>
}

export namespace UserRepositoryContract {
  export const USER_REPOSITORY_INJECTOR = Symbol('UserRepositoryContract')
  export type TUserFilter = IFilterInterface<Prisma.UserWhereInput>
  export type TDOUserRepository = {
    users: IGenericRepositoryContract<UserEntity>
  }
}
