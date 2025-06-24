import { Module } from '@nestjs/common'
import { APP_GUARD } from '@nestjs/core'
import { CqrsModule } from '@nestjs/cqrs'
import { JwtModule, JwtService } from '@nestjs/jwt'

import { ENVIRONMENT } from '@main/env/environment'

import { SharedModule } from '@shared/shared.module'

import { ResetPasswordCommandHandler } from '@auth/application/handlers/reset-password-command.handler'
import { SignInCommandHandler } from '@auth/application/handlers/sign-in-command.handler'
import { ValidateJwtHandler } from '@auth/application/handlers/validate-jwt.handler'
import { ValidateUserHandler } from '@auth/application/handlers/validate-user.handler'
import { SendLoginCodeUseCase } from '@auth/application/useCases/generation/send-login-code.useCase'
import { SendResetPasswordUseCase } from '@auth/application/useCases/generation/send-reset-password-code.useCase'
import { ResetPasswordUseCase } from '@auth/application/useCases/validation/reset-password.useCase'
import { SignInUseCase } from '@auth/application/useCases/validation/sign-in.useCase'
import { ValidateJwtUseCase } from '@auth/application/useCases/validation/validate-jwt.useCase'
import { ValidateOTPLoginUseCase } from '@auth/application/useCases/validation/validate-otp-login.useCase'
import { ValidateUserUseCase } from '@auth/application/useCases/validation/validate-user.useCase'
import { AuthTokenRepositoryContract } from '@auth/domain/contracts/auth-token-repository.contract'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import { ResetPasswordController } from '@auth/infra/controllers/reset-password/reset-password.controller'
import { SendLoginCodeController } from '@auth/infra/controllers/send-login-code/send-login-code.controller'
import { SendResetPasswordController } from '@auth/infra/controllers/send-reset-password/send-reset-password.controller'
import { SignInController } from '@auth/infra/controllers/sign-in/sign-in.controller'
import { ValidateOTPLoginController } from '@auth/infra/controllers/validate-otp-login/validate-otp-login.controller'
import { AuthTokenMapper } from '@auth/infra/database/mappers/auth-token.mapper'
import { VerificationCodeMapper } from '@auth/infra/database/mappers/verification-code.mapper'
import { AuthTokenRepository } from '@auth/infra/database/repositories/auth-token.repository'
import { VerificationCodeRepository } from '@auth/infra/database/repositories/verification-code.repository'
import { JwtAuthGuard } from '@auth/infra/guards/jwt.guard'
import { RemoveExpiredTokensJob } from '@auth/infra/jobs/remove-expired-tokens.job'
import { RemoveExpiredVerificationCodesJob } from '@auth/infra/jobs/remove-expired-verification-codes.job'
import { AccessControlService } from '@auth/infra/services/access-control.service'
import { JwtStrategy } from '@auth/infra/strategies/jwt.strategy'
import { LocalStrategy } from '@auth/infra/strategies/local.strategy'

import { UserModule } from '@user/user.module'

import { MailerModule } from '@mailer/mailer.module'

@Module({
  imports: [
    CqrsModule,
    SharedModule,
    UserModule,
    MailerModule,
    JwtModule.register({
      secret: ENVIRONMENT.JWT.SECRET,
      signOptions: { expiresIn: ENVIRONMENT.JWT.EXPIRES_IN },
    }),
  ],
  controllers: [
    SendLoginCodeController,
    SendResetPasswordController,
    ValidateOTPLoginController,
    SignInController,
    ResetPasswordController,
  ],
  providers: [
    {
      provide: AuthTokenMapper.PROVIDER,
      useClass: AuthTokenMapper,
    },
    {
      provide: AuthTokenRepositoryContract.REPOSITORY_INJECTOR,
      useClass: AuthTokenRepository,
    },
    {
      provide: VerificationCodeMapper.PROVIDER,
      useClass: VerificationCodeMapper,
    },
    {
      provide: VerificationCodeRepositoryContract.REPOSITORY_INJECTOR,
      useClass: VerificationCodeRepository,
    },
    {
      provide: SendLoginCodeUseCase.PROVIDER,
      useClass: SendLoginCodeUseCase,
    },
    {
      provide: SendResetPasswordUseCase.PROVIDER,
      useClass: SendResetPasswordUseCase,
    },
    {
      provide: ValidateJwtUseCase.PROVIDER,
      useClass: ValidateJwtUseCase,
    },
    {
      provide: ValidateUserUseCase.PROVIDER,
      useClass: ValidateUserUseCase,
    },
    {
      provide: SignInUseCase.PROVIDER,
      useClass: SignInUseCase,
    },
    {
      provide: ValidateOTPLoginUseCase.PROVIDER,
      useClass: ValidateOTPLoginUseCase,
    },
    {
      provide: ResetPasswordUseCase.PROVIDER,
      useClass: ResetPasswordUseCase,
    },
    {
      provide: SendResetPasswordUseCase.PROVIDER,
      useClass: SendResetPasswordUseCase,
    },
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: 'JWT_SERVICE',
      useExisting: JwtService,
    },
    {
      provide: AccessControlService.PROVIDER,
      useClass: AccessControlService,
    },
    RemoveExpiredTokensJob,
    RemoveExpiredVerificationCodesJob,
    SignInCommandHandler,
    ResetPasswordCommandHandler,
    ValidateUserHandler,
    ValidateJwtHandler,
    LocalStrategy,
    JwtStrategy,
  ],
})
export class AuthModule {}
