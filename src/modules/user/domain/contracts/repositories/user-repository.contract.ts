import {
  IFilterInterface,
  IGenericRepositoryContract,
} from '@shared/domain/contracts/gateway/IGenericRepository.contract'

import { UserEntity } from '@user/domain/entities/user.entity'

export interface IUserRepositoryContract
  extends IGenericRepositoryContract<UserEntity> {
  find: (filter: IFilterInterface) => Promise<UserEntity | null>
  findAll: (filter?: IFilterInterface) => Promise<UserEntity[]>
  upsertMany: (domainObject: UserEntity[]) => Promise<{
    totalInsert: number
    totalFailure: { code: string; reason: string }[]
  }>
  upsert: (user: UserEntity) => Promise<void>
}

export namespace IUserRepositoryContract {
  export const USER_REPOSITORY_INJECTOR = Symbol('IUserRepositoryContract')

  export type TDOUserRepository = {
    users: IGenericRepositoryContract<UserEntity>
  }
}
