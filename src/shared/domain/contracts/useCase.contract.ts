export interface IUseCaseContract<Input, Output> {
  run: (data: Input) => Promise<Output>
}
