import { HttpStatus } from '@nestjs/common'
import { Result, type UseCaseError } from '@shared/domain/core'

export namespace ValidateUserErrors {
  export class InvalidCredentials extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'Email ou senha incorretos',
        statusCode: HttpStatus.UNAUTHORIZED,
        success: false
      })
    }
  }

  export class UserNotFound extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'Usuário não encontrado',
        statusCode: HttpStatus.NOT_FOUND,
        success: false
      })
    }
  }
}
