import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { Observable } from 'rxjs'

import { ROLE_KEY } from '@shared/infra/decorators/roles.decorator'

import { AccessControlService } from '@auth/infra/services/access-control.service'

import { ERoles } from '@user/domain/enums/roles.enum'

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private accessControlService: AccessControlService,
  ) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<ERoles[]>(ROLE_KEY, [
      context.getHandler(),
      context.getClass(),
    ])

    const request = context.switchToHttp().getRequest()
    const route = request.route?.path || request.url

    if (route === '/alerts/upload-image') {
      return true
    }
    const user = request.user
    if (!user) return false

    for (let role of requiredRoles) {
      const result = this.accessControlService.isAuthorized({
        requiredRole: role,
        currentRole: user.role,
      })

      if (result) {
        return true
      }
    }

    return false
  }
}
