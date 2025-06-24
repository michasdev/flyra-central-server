import {
  BaseProjectError,
  ERROR_PROTOCOLS,
} from '@shared/domain/protocols/baseProjectErrors'

export namespace ValidateUserErrors {
  export class InvalidCredentials extends BaseProjectError {
    public constructor() {
      super(ERROR_PROTOCOLS.UNAUTHORIZED, 'Email ou senha incorretos.')
    }
  }

  export class UserNotValidated extends BaseProjectError {
    public constructor() {
      super(
        ERROR_PROTOCOLS.UNAUTHORIZED,
        'Você precisa fazer login via OTP (código de 6 digitos) para validar sua conta.',
      )
    }
  }
}
