import { LoginCodeErrors } from "@auth/domain/errors/loginCodeErrors";
import { HttpStatus } from "@nestjs/common";

describe('LoginCodeErrors', () => {
    it('Should create an InvalidOrExpiredCode error with the correct properties', () => {
        const error = new LoginCodeErrors.InvalidOrExpiredCode();

        expect(error.isSuccess).toBe(false);
        expect(error.isFailure).toBe(true);
        expect(error.errorValue().message).toBe('Código inválido ou expirado');
        expect(error.errorValue().statusCode).toBe(HttpStatus.UNAUTHORIZED);
    });

    it('Should create a UserNotValidated error with the correct properties', () => {
        const error = new LoginCodeErrors.UserNotValidated();

        expect(error.isSuccess).toBe(false);
        expect(error.isFailure).toBe(true);
        expect(error.errorValue().message).toBe(
            'Enviamos um código de validação para o seu email, por favor valide sua conta antes de fazer login'
        );
        expect(error.errorValue().statusCode).toBe(HttpStatus.UNAUTHORIZED);
    });

    it('Should create a UserNotFound error with the correct properties', () => {
        const error = new LoginCodeErrors.UserNotFound();

        expect(error.isSuccess).toBe(false);
        expect(error.isFailure).toBe(true);
        expect(error.errorValue().message).toBe('Nenhum usuário encontrado com esse email');
        expect(error.errorValue().statusCode).toBe(HttpStatus.NOT_FOUND);
    });
});
