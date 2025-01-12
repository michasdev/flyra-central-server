import { createParamDecorator, type ExecutionContext } from '@nestjs/common'
import { IUserPayload } from '@/domain/auth/models/userPayload.model'

export const CurrentUser = createParamDecorator(
  (data: unknown, context: ExecutionContext): IUserPayload => {
    const req = context.switchToHttp().getRequest()
    return req.user
  }
)
