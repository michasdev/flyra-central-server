import { faker } from '@faker-js/faker'
import { hash } from 'bcrypt'

import {
  UserEntity,
  type TUserEntityProps,
} from '@user/domain/entities/user.entity'
import { ERoles } from '@user/domain/enums/roles.enum'

export const UserEntityMocked = async (
  props?: Partial<TUserEntityProps>,
): Promise<UserEntity> => {
  const mockUser = new UserEntity({
    organizationId: faker.string.uuid(),
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    email: faker.internet.email(),
    password: await hash('valid-password', 10),
    isVerified: true,
    role: ERoles.ORG_ADMIN,
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
    deletedAt: null,
    ...props,
  })

  return mockUser
}
