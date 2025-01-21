import { HttpStatus } from '@nestjs/common'
import { Result, type UseCaseError } from '@shared/domain/core'

export namespace ValidateTokenErrors {
  export class InvalidToken extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'Token jwt inválido',
        statusCode: HttpStatus.UNAUTHORIZED,
        success: false
      })
    }
  }

  export class ExpiratedToken extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'Token jwt expirado',
        statusCode: HttpStatus.UNAUTHORIZED,
        success: false
      })
    }
  }
}
