import { UserEntity } from '../../../../domain/user/entities/userEntity'
import { FakeUserRepository } from '@/test/mocks/fakeUserRepository'
import { CreateUserUseCase } from '../../../../domain/user/usecases/createUserUseCase'
import { CreateUserErrors } from '../../../../domain/user/errors/createUserErrors'
import { Role } from '@/shared/constants/enums/rolesEnum'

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
      role: Role.ORG_OBSERVER,
      password: 'fakePassword'
    })
    expect(exec.isLeft()).toBeFalsy()
    expect(exec.isRight()).toBeTruthy()

    if (exec.isRight()) {
      expect(exec.value.getResult().user).toBeInstanceOf(UserEntity)
      expect(fakeUserRepository.users).toEqual([exec.value.getResult().user])
    }
  })

  it('should not create a new user if email already exists', async () => {
    const user = new UserEntity({
      email: 'fakeMail',
      name: 'fakeName',
      password: 'fakePassword',
      role: Role.ORG_OBSERVER,
      organizationId: 'fake'
    })

    fakeUserRepository.users.push(user)
    const exec = await createUserUseCase.run({
      email: 'fakeMail',
      name: 'fakeName',
      organizationId: 'fakeOrgId',
      role: Role.ORG_OBSERVER,
      password: 'fakePassword'
    })

    expect(exec.isLeft()).toBeTruthy()
    expect(exec.isRight()).toBeFalsy()
    expect(exec.value.errorValue().message).toEqual('User already exists')
  })
})
