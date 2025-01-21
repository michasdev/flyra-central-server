import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards
} from '@nestjs/common'
import { SignInUseCase } from '@auth/application/usecases/signInUseCase'
import { LocalAuthGuard } from '@auth/presentation/guards/localAuth.guard'
import { JwtAuthGuard } from '@auth/presentation/guards/jwtAuth.guard'
import { Public } from '@shared/decorators/isPublic.decorator'
import { CurrentUser } from '@shared/decorators/currentUser.decorator'
import { UserEntity } from '@user/domain/entities/userEntity'
import { CheckResultInterceptor } from '@shared/domain/core/checkResult.interceptor'
import { RoleGuard } from '@auth/presentation/guards/role.guard'
import { Role } from '@shared/constants/enums/rolesEnum'
import { Roles } from '@shared/decorators/roles.decorator'

@Controller('auth')
export class AuthController {
  constructor(private readonly signInUseCase: SignInUseCase) {}

  @Post('signIn')
  @HttpCode(HttpStatus.OK)
  @Public()
  @UseGuards(LocalAuthGuard)
  async signIn(@CurrentUser() req: UserEntity) {
    const result = await this.signInUseCase.run({ user: req })
    return CheckResultInterceptor(result)
  }

  @Get('test')
  @Roles(Role.ORG_ADMIN)
  @UseGuards(JwtAuthGuard, RoleGuard)
  async test(@CurrentUser() currentUser) {
    return currentUser
  }
}
