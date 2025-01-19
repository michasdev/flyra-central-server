import { ValidateTokenErrors } from "@/domain/auth/errors/validateTokenErrors"

describe('ValidateTokenErrors', () => {
  it('Should create an instance with the correct properties', () => {
    const error = new ValidateTokenErrors.ExpiratedToken()
    const error2 = new ValidateTokenErrors.InvalidToken()

    expect(error.isSuccess).toBe(false)
    expect(error.isFailure).toBe(true)
    expect(error.errorValue().message).toBe('Token jwt expirado')

    expect(error2.isSuccess).toBe(false)
    expect(error2.isFailure).toBe(true)
    expect(error2.errorValue().message).toBe('Token jwt inválido')
  })        
})