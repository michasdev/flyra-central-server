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
        'Enviamos um código de validação para o seu email, por favor valide sua conta antes de fazer login',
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
