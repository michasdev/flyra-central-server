import { Result, type UseCaseError } from '@shared/domain/core'

export namespace CreateOutfitErrors {
  export class UserAlreadyExists extends Result<UseCaseError> {
    public constructor () {
      super(false, {
        message: 'User already exists.',
        statusCode: 400
      })
    }
  }
}