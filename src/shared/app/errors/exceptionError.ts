import { HttpException } from '@nestjs/common'

import { BaseProjectError } from '@shared/domain/protocols/baseProjectErrors'
import { LogService } from '@shared/infra/utils/logger'

export class InternalExceptionError extends BaseProjectError {
  private readonly exceptionLogger = LogService.register(
    InternalExceptionError.name,
  )

  private readonly DEFAULT_ERROR_MESSAGE_ERROR: string = 'Internal server error'
  private readonly DEFAULT_STATUS_CODE: number = 500
  private readonly DEFAULT_MESSAGE_ERROR_MESSAGE: string =
    'An unexpected error occurred'

  public constructor(
    protected readonly exception?: BaseProjectError | HttpException | Error,
  ) {
    super()
  }

  public override getProtocol() {
    if (this.exception instanceof BaseProjectError) {
      return this.exception.getProtocol()
    }

    if (
      this.exception instanceof HttpException &&
      this.exception.getStatus() === 404
    ) {
      return {
        statusCode: this.exception.getStatus(),
        statusMessage: 'Not found',
        message: this.exception.message,
        data: null,
      }
    }

    this.snapshot(
      this.exception?.message ?? 'origin error not available',
      this.exception?.stack ?? 'origin name not available',
    )

    return {
      statusCode: this.DEFAULT_STATUS_CODE,
      statusMessage: this.DEFAULT_ERROR_MESSAGE_ERROR,
      message: this.DEFAULT_MESSAGE_ERROR_MESSAGE,
      data: null,
    }
  }

  private snapshot(originError: string, originName: string) {
    this.exceptionLogger.error(originError, originName)
  }
}
