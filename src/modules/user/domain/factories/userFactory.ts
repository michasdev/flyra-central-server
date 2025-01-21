import { Role } from '@shared/constants/enums/rolesEnum'
import { UserEntity } from '@user/domain/entities/userEntity'

type Override = Partial<UserEntity>

export const makeUser = ({ id, ...user }: Override): UserEntity => {
  return new UserEntity(
    {
      name: 'fake name',
      email: 'fake email',
      password: 'fake password',
      organizationId: user.organizationId ?? 'fakeorgID',
      role: user.role ?? Role.ORG_OBSERVER,
      isVerified: user.isVerified ?? false,
      ...user
    },
    { id }
  )
}
