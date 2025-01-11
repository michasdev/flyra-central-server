import { type Result, type UseCaseError } from '@shared/domain/core'
import { type Either } from '@shared/domain/core/either'
import {
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
  UnprocessableEntityException
} from '@nestjs/common'

export const CheckResultInterceptor = <T>(
  response: Either<Result<UseCaseError>, T>
) => {
  if (response.isLeft()) {
    const message = response.value.errorValue().message
    const statusCode = response.value.errorValue().statusCode

    if (statusCode === 400) throw new BadRequestException(message)
    if (statusCode === 401) throw new UnauthorizedException(message)
    if (statusCode === 404) throw new NotFoundException(message)
    if (statusCode === 422) throw new UnprocessableEntityException(message)
  }

  const sendResponse = (response.value as Result<T>).getResult() as T

  return sendResponse
}
