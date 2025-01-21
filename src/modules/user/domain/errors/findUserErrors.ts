import { Result, type UseCaseError } from '@shared/domain/core'

export namespace FindUserErrors {
  export class UserNotFound extends Result<UseCaseError> {
    public constructor() {
      super(false, {
        message: 'User not found',
        statusCode: 404,
        success: false
      })
    }
  }
}
