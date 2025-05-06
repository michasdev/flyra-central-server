import { faker } from '@faker-js/faker'

import {
  AuthTokenEntity,
  type TAuthTokenEntityProps,
} from '@auth/domain/entities/auth-token.entity'

export const AuthTokenEntityMocked = (
  props?: Partial<TAuthTokenEntityProps>,
): AuthTokenEntity => {
  const mockAuthToken = new AuthTokenEntity({
    id: faker.string.uuid(),
    token: faker.string.uuid(),
    isRevoked: faker.datatype.boolean(),
    issuedAt: faker.date.past(),
    userId: faker.string.uuid(),
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
    deletedAt: null,
    expiresAt: faker.date.future(),
    ...props,
  })

  return mockAuthToken
}
