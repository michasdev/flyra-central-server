import { faker } from '@faker-js/faker'

import {
  UserEntity,
  type TUserEntityProps,
} from '@user/domain/entities/user.entity'
import { ERoles } from '@user/domain/enums/roles.enum'

export const UserEntityMocked = (
  props?: Partial<TUserEntityProps>,
): UserEntity => {
  const mockUser = new UserEntity({
    organizationId: faker.string.uuid(),
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    email: faker.internet.email(),
    password: faker.internet.password(),
    isVerified: true,
    role: ERoles.ORG_ADMIN,
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
    deletedAt: null,
    ...props,
  })

  return mockUser
}
