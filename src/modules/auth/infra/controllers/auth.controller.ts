import {
  Body,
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
import { SendLoginCodeUseCase } from '@auth/application/usecases/sendLoginCodeUseCase'
import { ValidateLoginCodeUseCase } from '@auth/application/usecases/validateLoginCodeUseCase'
import { ValidateLoginCodeDTO } from '@auth/application/dtos/validateLoginCode.dto'
import { SendLoginCodeDTO } from '@auth/application/dtos/sendLoginCode.dto'
import { ValidateAccountCodeDTO } from '@auth/application/dtos/validateAccountCode.dto'
import { ValidateAccountCodeUseCase } from '@auth/application/usecases/validateAccountCodeUseCase'
import { SendValidateAccountCodeUseCase } from '@auth/application/usecases/sendValidateAccountCodeUseCase'
import { SendValidateAccountCodeDTO } from '@auth/application/dtos/sendValidateAccountCode.dto'
import { SendResetPasswordCodeUseCase } from '@auth/application/usecases/sendPasswordResetCodeUseCase'
import { ResetPasswordUseCase } from '@auth/application/usecases/resetPasswordUseCase'
import { SendPasswordResetCodeDTO } from '@auth/application/dtos/sendPasswordResetCode.dto'
import { ResetPasswordDTO } from '@auth/infra/controllers/reset-password/resetPassword.dto'

@Controller('auth')
export class AuthController {
  constructor(
    private readonly signInUseCase: SignInUseCase,
    private readonly sendLoginCodeUseCase: SendLoginCodeUseCase,
    private readonly sendValidateAccountCodeUseCase: SendValidateAccountCodeUseCase,
    private readonly sendResetPasswordCodeUseCase: SendResetPasswordCodeUseCase,
    private readonly validateLoginCodeUseCase: ValidateLoginCodeUseCase,
    private readonly validateAccountCodeUseCase: ValidateAccountCodeUseCase,
    private readonly resetPasswordUseCase: ResetPasswordUseCase
  ) {}

  @Post('signIn')
  @HttpCode(HttpStatus.OK)
  @Public()
  @UseGuards(LocalAuthGuard)
  async signIn(@CurrentUser() req: UserEntity) {
    const result = await this.signInUseCase.resolve({ user: req })
    return CheckResultInterceptor(result)
  }

  @Get('test')
  @Roles(Role.ORG_ADMIN)
  @UseGuards(JwtAuthGuard, RoleGuard)
  async test(@CurrentUser() currentUser) {
    return currentUser
  }

  @Post('sendLoginCode')
  @Public()
  async sendLoginCode(@Body() { email }: SendLoginCodeDTO) {
    const result = await this.sendLoginCodeUseCase.resolve({
      email
    })
    return CheckResultInterceptor(result)
  }
  
  @Post('sendResetPasswordCode')
  @Public()
  async sendResetPasswordCode(@Body() { email }: SendPasswordResetCodeDTO) {
    const result = await this.sendResetPasswordCodeUseCase.resolve({
      email
    })
    return CheckResultInterceptor(result)
  }
  
  @Post('sendValidateAccountCode')
  @Public()
  async sendValidateAccountCode(@Body() { email }: SendValidateAccountCodeDTO) {
    const result = await this.sendValidateAccountCodeUseCase.resolve({
      email
    })
    return CheckResultInterceptor(result)
  }

  @Post('validateLoginCode')
  @Public()
  async validateLoginCode(@Body() { code, email }: ValidateLoginCodeDTO) {
    const result = await this.validateLoginCodeUseCase.resolve({ email, code })
    return CheckResultInterceptor(result)
  }

  @Post('validateAccountCode')
  @Public()
  async validateAccountCode(
    @Body() { code, newPassword }: ValidateAccountCodeDTO
  ) {
    const result = await this.validateAccountCodeUseCase.resolve({
      newPassword,
      code
    })
    return CheckResultInterceptor(result)
  }


  @Post('resetPassword')
  @Public()
  async resetPassword(@Body() { code, newPassword }: ResetPasswordDTO) {
    const result = await this.resetPasswordUseCase.resolve({
      newPassword,
      code
    })
    return CheckResultInterceptor(result)
  }
}
