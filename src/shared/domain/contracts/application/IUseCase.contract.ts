import { BaseProjectError } from '@shared/domain/protocols/baseProjectErrors'

import { Either } from '../../core'

export interface UseCaseContract<Input, Output, Errors = BaseProjectError> {
  resolve: (
    data: UseCaseContract.toInput<Input>,
  ) => UseCaseContract.toResult<Output, Errors>
}

export namespace UseCaseContract {
  export type toInput<T> = T
  export type toResult<Output, Errors = BaseProjectError> = Promise<
    Either<Errors, Output>
  >
}
