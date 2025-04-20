import { createParamDecorator, type ExecutionContext } from '@nestjs/common'

import { TJwtUserDTO } from '@auth/infra/strategies/jwt-user.dto'

export const CurrentUser = createParamDecorator(
  (data: unknown, context: ExecutionContext): TJwtUserDTO => {
    const req = context.switchToHttp().getRequest()
    return req.user
  },
)
