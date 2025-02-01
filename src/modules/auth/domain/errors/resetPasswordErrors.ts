import { HttpStatus } from '@nestjs/common'
import { Result, type UseCaseError } from '@shared/domain/core'

export namespace ResetPasswordErrors {
  export class InvalidOrExpiredCode extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'Código inválido ou expirado',
        statusCode: HttpStatus.UNAUTHORIZED,
        success: false
      })
    }
  }

  export class UserNotValidated extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'Confira seu email para validar sua conta e definir sua senha',
        statusCode: HttpStatus.UNAUTHORIZED,
        success: false
      })
    }
  }

  export class UserNotFound extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'Nenhum usuário encontrado com esse email',
        statusCode: HttpStatus.NOT_FOUND,
        success: false
      })
    }
  }


}
