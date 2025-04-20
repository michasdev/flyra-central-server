import { Catch, ArgumentsHost, HttpException, HttpServer } from '@nestjs/common'
import { BaseExceptionFilter } from '@nestjs/core'
import { FastifyReply } from 'fastify'

@Catch(HttpException)
export class FastifyHttpExceptionFilter extends BaseExceptionFilter {
  public constructor(protected readonly exception?: HttpServer) {
    super(exception)
  }
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<FastifyReply>()
    const status = exception.getStatus()
    const errorResponse = exception.getResponse()

    response.status(status).send({
      statusCode: status,
      ...(typeof errorResponse === 'string'
        ? { message: errorResponse }
        : errorResponse),
    })
  }
}
