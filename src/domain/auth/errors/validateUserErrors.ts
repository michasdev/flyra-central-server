import { HttpStatus } from '@nestjs/common'
import { Result, type UseCaseError } from '@shared/domain/core'

export namespace ValidateUserErrors {
  export class InvalidCredentials extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'Invalid credentials',
        statusCode: HttpStatus.UNAUTHORIZED
      })
    }
  }
}
