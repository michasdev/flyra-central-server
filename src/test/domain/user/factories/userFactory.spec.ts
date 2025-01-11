import { UserEntity } from '@/domain/user/entities/userEntity'
import { makeUser } from '@/domain/user/factories/userFactory'

describe('UserFactory', () => {
  it('Should create an user with the correct properties', () => {
    const fakeUser = {
      email: 'fakeMail',
      name: 'fakeName',
      organizationId: 'fakeOrgId',
      password: 'fakePassword'
    }
    const user = makeUser(fakeUser)

    expect(user).toBeInstanceOf(UserEntity)
    expect(user.email).toBe(fakeUser.email)
    expect(user.name).toBe(fakeUser.name)
    expect(user.organizationId).toBe(fakeUser.organizationId)
    expect(user.password).toBe(fakeUser.password)
  })
})
