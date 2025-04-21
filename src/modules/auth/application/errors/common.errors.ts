import {
  BaseProjectError,
  ERROR_PROTOCOLS,
} from '@shared/domain/protocols/baseProjectErrors'

export namespace CommonAuthErrors {
  export class InvalidOrExpiredCode extends BaseProjectError {
    public constructor() {
      super(ERROR_PROTOCOLS.UNAUTHORIZED, 'Código inválido ou expirado')
    }
  }

  export class UserNotValidated extends BaseProjectError {
    public constructor() {
      super(
        ERROR_PROTOCOLS.UNAUTHORIZED,
        'Enviamos um link você definir sua senha, por favor, verifique seu email',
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
