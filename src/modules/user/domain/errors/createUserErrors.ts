import { Result, type UseCaseError } from '@shared/domain/core'

export namespace CreateUserErrors {
  export class UserAlreadyExists extends Result<UseCaseError> {
    public constructor () {
      super(false, {
        message: 'User already exists',
        statusCode: 400,
        success: false
      })
    }
  }
}