interface IUseCaseError {
  message: string
  statusCode: number
}

export abstract class UseCaseError implements IUseCaseError {
  public message: string
  public statusCode: number
  public success: boolean = false
  constructor(message: string, statusCode: number, success: boolean = false) {
    this.message = message
    this.statusCode = statusCode
    this.success = success
  }
}
