import {
  BaseProjectError,
  ERROR_PROTOCOLS,
} from '@shared/domain/protocols/baseProjectErrors'

export namespace LoginCodeErrors {
  export class InvalidOrExpiredCode extends BaseProjectError {
    public constructor() {
      super(ERROR_PROTOCOLS.UNAUTHORIZED, 'Código inválido ou expirado')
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

  export class UserNotFound extends BaseProjectError {
    public constructor() {
      super(
        ERROR_PROTOCOLS.NOT_FOUND,
        'Nenhum usuário encontrado com esse email',
      )
    }
  }
}
