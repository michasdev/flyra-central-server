import { AuthTokenEntity } from '@auth/domain/entities/authTokenEntity'
import { MapperContract } from '@shared/domain/contracts/services/mapper.contract'
import { AuthToken as AuthTokenRaw } from '@prisma/client'

export class AuthTokenMapper implements MapperContract {
  static toPersistence(target: AuthTokenEntity): AuthTokenRaw {
    return {
        id: target.id,
        createdAt: target.createdAt,
        expiresAt: target.expiresAt,
        isRevoked: target.isRevoked,
        issuedAt: target.issuedAt,
        token: target.token,
        userId: target.userId,
    }
  }

  static toDomain(target: AuthTokenRaw): AuthTokenEntity {
    return new AuthTokenEntity(
      {
        createdAt: target.createdAt,
        expiresAt: target.expiresAt,
        isRevoked: target.isRevoked,
        issuedAt: target.issuedAt,
        token: target.token,
        userId: target.userId,
      },
      { id: target.id }
    )
  }
}
