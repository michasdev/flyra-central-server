import { Logger, MiddlewareConsumer, Module } from '@nestjs/common'
import { AuthController } from '@auth/infra/controllers/auth.controller'
import { JwtStrategy } from '@auth/infra/strategies/jwt.strategy'
import { LocalStrategy } from '@auth/infra/strategies/local.strategy'
import { SignInUseCase } from '@auth/application/usecases/signInUseCase'
import { ValidateUserUseCase } from '@auth/application/usecases/validateUserUseCase'
import { DatabaseModule } from '@database/database.module'
import { JwtModule } from '@nestjs/jwt'
import { UserModule } from '@user/user.module'
import { SignInDTOValidateMiddleware } from '@auth/presentation/middlewares/signInDTOValidator.middleware'
import { AccessControlService } from '@auth/infra/services/access-control.service'
import { ENVIRONMENT } from '@config/environment'
import { ValidateTokenUseCase } from '@auth/application/usecases/validateTokenUseCase'
import { RemoveExpiredTokensJob } from '@auth/infra/jobs/removeExpiredTokens.job'
import { SendLoginCodeUseCase } from '@auth/application/usecases/sendLoginCodeUseCase'
import { AuthTokenRepositoryContract } from '@auth/domain/contracts/authTokenRepository.contract'
import { AuthTokenRepository } from '@auth/infra/repositories/authTokenRepository'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verificationCodeRepository.contract'
import { VerificationCodeRepository } from '@auth/infra/repositories/verificationCodeRepository'
import { MailerModule } from '@mailer/mailer.module'
import { ValidateLoginCodeUseCase } from '@auth/application/usecases/validateLoginCodeUseCase'
import { RemoveExpiredVerificationCodesJob } from '@auth/infra/jobs/removeExpiredVerificationCodes'
import { ValidateAccountCodeUseCase } from '@auth/application/usecases/validateAccountCodeUseCase'
import { SendValidateAccountCodeUseCase } from '@auth/application/usecases/sendValidateAccountCodeUseCase'
import { SendResetPasswordCodeUseCase } from '@auth/application/usecases/sendPasswordResetCodeUseCase'
import { ResetPasswordUseCase } from '@auth/application/usecases/resetPasswordUseCase'

@Module({
  controllers: [AuthController],
  providers: [
    LocalStrategy,
    JwtStrategy,
    SendLoginCodeUseCase,
    SendValidateAccountCodeUseCase,
    SendResetPasswordCodeUseCase,
    ValidateLoginCodeUseCase,
    ValidateUserUseCase,
    ValidateTokenUseCase,
    ValidateAccountCodeUseCase,
    SignInUseCase,
    AccessControlService,
    RemoveExpiredTokensJob,
    RemoveExpiredVerificationCodesJob,
    Logger,
    {
      provide: ResetPasswordUseCase.PROVIDER,
      useClass: ResetPasswordUseCase
    },
    {
      provide: AuthTokenRepositoryContract,
      useClass: AuthTokenRepository
    },
    {
      provide: VerificationCodeRepositoryContract,
      useClass: VerificationCodeRepository
    }
  ],
  exports: [AuthTokenRepositoryContract, VerificationCodeRepositoryContract],
  imports: [
    DatabaseModule,
    UserModule,
    MailerModule,
    JwtModule.register({
      secret: ENVIRONMENT.JWT.SECRET,
      signOptions: { expiresIn: ENVIRONMENT.JWT.EXPIRES_IN }
    })
  ]
})
export class AuthModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(SignInDTOValidateMiddleware).forRoutes('auth/signIn')
  }
}
