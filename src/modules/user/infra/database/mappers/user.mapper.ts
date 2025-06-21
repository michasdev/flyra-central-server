import { User as PrismaUser } from '@prisma/client'

import { IMapperContract } from '@shared/domain/contracts'

import { UserEntity } from '@user/domain/entities/user.entity'
import { ERoles } from '@user/domain/enums/roles.enum'

export class UserMapper implements IMapperContract<PrismaUser, UserEntity> {
  toPersistence(target: UserEntity, generatedId?: number): PrismaUser {
    return {
      id: target.id,
      name: target.name,
      email: target.email,
      password: target.password,
      role: target.role,
      isVerified: target.isVerified,
      createdAt: target.createdAt,
      updatedAt: target.updatedAt,
      deletedAt: target.deletedAt,
      organizationId: target.organizationId,
      teamIDs: target.teamIDs,
    }
  }

  toDomain(target: PrismaUser): UserEntity {
    return new UserEntity({
      id: target.id,
      name: target.name,
      email: target.email,
      password: target.password,
      role: ERoles[target.role],
      isVerified: target.isVerified,
      createdAt: target.createdAt,
      updatedAt: target.updatedAt,
      deletedAt: target.deletedAt,
      organizationId: target.organizationId,
      teamIDs: target.teamIDs,
    })
  }
}

export namespace UserMapper {
  export const PROVIDER = Symbol('USER_MAPPER')
}
