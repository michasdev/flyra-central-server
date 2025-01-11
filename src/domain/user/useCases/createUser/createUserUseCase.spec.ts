import { UserEntity } from '../../entities/userEntity'
import { FakeUserRepository } from '@/test/mocks/fakeUserRepository'
import { CreateUserUseCase } from './createUserUseCase'

let fakeUserRepository = new FakeUserRepository()
let createUserUseCase = new CreateUserUseCase(fakeUserRepository)

describe('CreateUserUseCase', () => {
  beforeEach(() => {
    fakeUserRepository = new FakeUserRepository()
    createUserUseCase = new CreateUserUseCase(fakeUserRepository)
  })

  it('should create a new user', async () => {
    const exec = await createUserUseCase.run({
      email: 'fakeMail',
      name: 'fakeName',
      organizationId: 'fakeOrgId',
      password: 'fakePassword'
    })
    expect(exec.isLeft()).toBeFalsy()
    expect(exec.isRight()).toBeTruthy()

    if (exec.isRight()) {
      expect(exec.value.getResult().user).toBeInstanceOf(UserEntity)
      expect(fakeUserRepository.users).toEqual([exec.value.getResult().user])
    }
  })
})
