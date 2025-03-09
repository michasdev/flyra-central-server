import { ArgumentsHost, Catch, HttpException, HttpServer } from '@nestjs/common'
import { BaseExceptionFilter } from '@nestjs/core'
import * as Sentry from '@sentry/node'
import { FastifyReply } from 'fastify'

import { InternalExceptionError } from '@shared/app/errors/exceptionError'
import { BaseProjectError } from '@shared/domain/protocols/baseProjectErrors'

@Catch()
export class CaptureExceptionFilter extends BaseExceptionFilter {
  public constructor (
    protected readonly exception?: HttpServer
  ) {
    super(exception)
  }

  public catch (exception: BaseProjectError | HttpException, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<FastifyReply>()

    if (exception instanceof BaseProjectError) {
      const { message, statusCode, statusMessage } = exception.getProtocol()
      return response
        .status(exception.status)
        .send({
          statusCode,
          statusMessage,
          message,
          cause: exception.getCauseError(),
          data: null
        })
    }

    const exceptionError = new InternalExceptionError(exception)
      .getProtocol()

    if (exceptionError.statusCode >= 500) {
      void Sentry.captureException(exception)
    }

    return response
      .status(exceptionError.statusCode)
      .send({
        statusCode: exceptionError.statusCode,
        statusMessage: exceptionError.statusMessage,
        message: exceptionError.message,
        data: exceptionError.data
      })
  }
}
