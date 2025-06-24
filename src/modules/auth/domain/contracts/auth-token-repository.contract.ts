import { Prisma } from '@prisma/client'

import {
  IFilterInterface,
  IGenericRepositoryContract,
} from '@shared/domain/contracts/gateway/IGenericRepository.contract'

import { AuthTokenEntity } from '@auth/domain/entities/auth-token.entity'

export abstract class AuthTokenRepositoryContract
  implements IGenericRepositoryContract<AuthTokenEntity>
{
  abstract find(
    filter: AuthTokenRepositoryContract.TAuthTokenFilter,
  ): Promise<AuthTokenEntity | null>

  abstract findById(id: string): Promise<AuthTokenEntity | null>

  abstract findByToken(token: string): Promise<AuthTokenEntity | null>

  abstract findByUserId(userId: string): Promise<AuthTokenEntity | null>

  abstract findAll(
    filter?: AuthTokenRepositoryContract.TAuthTokenFilter,
    limit?: number,
  ): Promise<AuthTokenEntity[]>

  abstract upsertMany(domainObject: AuthTokenEntity[]): Promise<{
    totalInsert: number
    totalFailure: { code: string; reason: string }[]
  }>

  abstract upsert(AuthToken: AuthTokenEntity): Promise<void>

  abstract deleteExpired(): Promise<{ totalDeleted: number }>
}

export namespace AuthTokenRepositoryContract {
  export const REPOSITORY_INJECTOR = Symbol('AuthTokenRepositoryContract')
  export type TAuthTokenFilter = IFilterInterface<Prisma.AuthTokenWhereInput>
  export type TDOAuthTokenRepository = {
    AuthTokens: IGenericRepositoryContract<AuthTokenEntity>
  }
}
