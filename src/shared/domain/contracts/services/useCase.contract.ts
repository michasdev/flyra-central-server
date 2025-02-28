import { Result, UseCaseError } from '@shared/domain/core'

import { Either } from '../../core'

export interface UseCaseContract<Input, Output, Errors = Result<UseCaseError>> {
  resolve: (data: UseCaseContract.toInput<Input>) => UseCaseContract.toResult<Output, Errors>
}

export namespace UseCaseContract {
  export type toInput<T> = T
  export type toResult<Output, Errors = Result<UseCaseError>> = Promise<Either<Errors, Output>>
}