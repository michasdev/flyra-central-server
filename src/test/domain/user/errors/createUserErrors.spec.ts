import { CreateUserErrors } from '@/domain/user/errors/createUserErrors'

describe('CreateUserErrors', () => {
  it('Should create an instance with the correct properties', () => {
    const error = new CreateUserErrors.UserAlreadyExists()

    expect(error.isSuccess).toBe(false)
    expect(error.isFailure).toBe(true)
    expect(error.errorValue().message).toBe('User already exists')
  })
})
