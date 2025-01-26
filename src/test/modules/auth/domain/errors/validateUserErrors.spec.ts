import { ValidateUserErrors } from '@auth/domain/errors/validateUserErrors'

describe('ValidateUserErrors', () => {
  it('Should create an instance with the correct properties', () => {
    const error = new ValidateUserErrors.InvalidCredentials()

    expect(error.isSuccess).toBe(false)
    expect(error.isFailure).toBe(true)
    expect(error.errorValue().message).toBe('Email ou senha incorretos')
  })
})
