import { ValidateUserErrors } from '@/domain/auth/errors/validateUserErrors'
import { ValidateUserUseCase } from '@/domain/auth/usecases/validateUserUseCase'
import { makeUser } from '@/domain/user/factories/userFactory'
import { FakeUserRepository } from '@/test/mocks/fakeUserRepository'
import { hash } from 'bcrypt'

describe('ValidateUserUseCase', () => {
  let validateUserUseCase: ValidateUserUseCase
  let userRepository: FakeUserRepository

  beforeEach(() => {
    userRepository = new FakeUserRepository()
    validateUserUseCase = new ValidateUserUseCase(userRepository)
  })

  it('should return invalid credentials if password does not match', async () => {
    const email = 'fakemail@mail.com'
    const password = 'fakepassword'

    const user = makeUser({
      email,
      password: await hash('fakepasswordincorrect', 10),
      id: 'fakeid',
      name: 'fakename',
      createdAt: new Date(),
      updatedAt: new Date()
    })
    userRepository.users.push(user)
    const result = await validateUserUseCase.run({ email, password })
    expect(result.isLeft()).toBeTruthy()
    if (result.isLeft()) {
      expect(result.value.errorValue().message).toBe(
        'Email ou senha incorretos'
      )
    }
  })

  it('should return invalid credentials if user not found', async () => {
    const email = 'fakemail@mail.com'
    const password = 'fakepassword'

    const result = await validateUserUseCase.run({ email, password })
    expect(result.isLeft()).toBeTruthy()
    if (result.isLeft()) {
      expect(result.value.errorValue().message).toBe(
        'Email ou senha incorretos'
      )
    }
  })

  it('should return user if password match and user exists', async () => {
    const email = 'fakemail@mail.com'
    const password = 'fakepassword'

    const user = makeUser({
      email,
      password: await hash(password, 10),
      id: 'fakeid',
      name: 'fakename',
      createdAt: new Date(),
      updatedAt: new Date()
    })
    userRepository.users.push(user)
    const result = await validateUserUseCase.run({ email, password })
    expect(result.isLeft()).toBeFalsy()
    expect(result.isRight()).toBeTruthy()

    if (result.isRight()) {
      expect(result.value.getResult()).toEqual(user)
    }
  })
})
