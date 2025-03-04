import { Role } from '@shared/constants/enums/rolesEnum'
import { MapperContract } from '@shared/domain/contracts/services/mapper.contract'
import { UserEntity } from '@user/domain/entities/userEntity'
import { User as UserRaw } from '@prisma/client'

export class UserMapper implements MapperContract {
  static toPersistence(target: UserEntity): UserRaw {
    return {
      id: target.id,
      email: target.email,
      name: target.name,
      password: target.password,
      role: target.role,
      createdAt: target.createdAt,
      updatedAt: target.updatedAt,
      organizationId: target.organizationId,
      isVerified: target.isVerified
    }
  }

  static toDomain(target: UserRaw): UserEntity {
    return new UserEntity(
      {
        name: target.name,
        email: target.email,
        password: target.password,
        role: target.role as Role,
        createdAt: target.createdAt,
        updatedAt: target.updatedAt,
        organizationId: target.organizationId || '',
        isVerified: target.isVerified
      },
      { id: target.id }
    )
  }
}
