import { ValidateTokenErrors } from "@auth/domain/errors/validateTokenErrors";

describe('ValidateTokenErrors', () => {
  it('Should create an ExpiratedToken error with the correct properties', () => {
    const error = new ValidateTokenErrors.ExpiratedToken();

    expect(error.isSuccess).toBe(false);
    expect(error.isFailure).toBe(true);
    expect(error.errorValue().message).toBe('Token jwt expirado');
  });

  it('Should create an InvalidToken error with the correct properties', () => {
    const error = new ValidateTokenErrors.InvalidToken();

    expect(error.isSuccess).toBe(false);
    expect(error.isFailure).toBe(true);
    expect(error.errorValue().message).toBe('Token jwt inválido');
  });
});
