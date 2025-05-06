import { faker } from '@faker-js/faker'

import {
  VerificationCodeEntity,
  type TVerificationCodeEntityProps,
} from '@auth/domain/entities/verification-code.entity'

export const VerificationCodeEntityMocked = (
  props?: Partial<TVerificationCodeEntityProps>,
): VerificationCodeEntity => {
  const mockVerificationCode = new VerificationCodeEntity({
    id: faker.string.uuid(),
    userId: faker.string.uuid(),
    code: faker.string.numeric(6),
    type: faker.helpers.arrayElement([
      'LOGIN_CODE',
      'PASSWORD_RECOVERY_CODE',
      'EMAIL_VERIFICATION_CODE',
    ]),
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
    deletedAt: null,
    expiresAt: faker.date.future(),
    used: false,
    ...props,
  } as TVerificationCodeEntityProps)

  return mockVerificationCode
}
