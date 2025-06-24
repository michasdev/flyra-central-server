import {
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  // UnauthorizedException,
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { AuthGuard } from '@nestjs/passport'

import { IS_PUBLIC_KEY } from '@shared/infra/decorators/is-public.decorator'

import { TJwtUserDTO } from '@auth/infra/strategies/jwt-user.dto'

// import { TJwtUserDTO } from '@auth/infra/strategies/jwt-user.dto'

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(private reflector: Reflector) {
    super()
  }
  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ])
    if (isPublic) {
      return true
    }
    return super.canActivate(context)
  }

  handleRequest<TUser = TJwtUserDTO>(err: unknown, user: TJwtUserDTO): TUser {
    // You can throw an exception based on either "info" or "err" arguments
    if (err || !user) {
      throw new UnauthorizedException({
        message: 'Unauthorized',
      })
    }
    return user as TUser
  }
}
