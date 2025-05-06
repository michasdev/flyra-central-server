import { AuthToken as PrismaAuthToken } from '@prisma/client'

import { IMapperContract } from '@shared/domain/contracts'

import { AuthTokenEntity } from '@auth/domain/entities/auth-token.entity'

export class AuthTokenMapper
  implements IMapperContract<PrismaAuthToken, AuthTokenEntity>
{
  toPersistence(
    target: AuthTokenEntity,
    generatedId?: number,
  ): PrismaAuthToken {
    return {
      id: target.id,
      token: target.token,
      createdAt: target.createdAt,
      expiresAt: target.expiresAt,
      isRevoked: target.isRevoked,
      issuedAt: target.issuedAt,
      userId: target.userId,
    }
  }

  toDomain(target: PrismaAuthToken): AuthTokenEntity {
    return new AuthTokenEntity({
      id: target.id,
      token: target.token,
      createdAt: target.createdAt,
      expiresAt: target.expiresAt,
      isRevoked: target.isRevoked,
      issuedAt: target.issuedAt,
      userId: target.userId,
    })
  }
}

export namespace AuthTokenMapper {
  export const PROVIDER = Symbol('AUTH_TOKEN_MAPPER')
}
