import { MailerModule } from '@mailer/mailer.module'
import { Module } from '@nestjs/common'
import { CqrsModule } from '@nestjs/cqrs'
import { JwtModule, JwtService } from '@nestjs/jwt'

import { ENVIRONMENT } from '@main/env/environment'

import { SharedModule } from '@shared/shared.module'

import { ValidateJwtHandler } from '@auth/application/handlers/validate-jwt.handler'
import { ValidateUserHandler } from '@auth/application/handlers/validate-user.handler'
import { SendLoginCodeUseCase } from '@auth/application/useCases/send-login-code.useCase'
import { ValidateJwtUseCase } from '@auth/application/useCases/validate-jwt.useCase'
import { ValidateUserUseCase } from '@auth/application/useCases/validate-user.useCase'
import { AuthTokenRepositoryContract } from '@auth/domain/contracts/auth-token-repository.contract'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import { SendLoginCodeController } from '@auth/infra/controllers/send-login-code/send-login-code.controller'
import { AuthTokenMapper } from '@auth/infra/database/mappers/auth-token.mapper'
import { VerificationCodeMapper } from '@auth/infra/database/mappers/verification-code.mapper'
import { AuthTokenRepository } from '@auth/infra/database/repositories/auth-token.repository'
import { VerificationCodeRepository } from '@auth/infra/database/repositories/verification-code.repository'
import { RemoveExpiredTokensJob } from '@auth/infra/jobs/remove-expired-tokens.job'
import { RemoveExpiredVerificationCodesJob } from '@auth/infra/jobs/remove-expired-verification-codes.job'
import { LocalStrategy } from '@auth/infra/strategies/local.strategy'

import { UserModule } from '@user/user.module'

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
  controllers: [SendLoginCodeController],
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
      provide: ValidateJwtUseCase.PROVIDER,
      useClass: ValidateJwtUseCase,
    },
    {
      provide: ValidateUserUseCase.PROVIDER,
      useClass: ValidateUserUseCase,
    },
    {
      provide: 'JWT_SERVICE',
      useExisting: JwtService,
    },
    RemoveExpiredTokensJob,
    RemoveExpiredVerificationCodesJob,
    ValidateUserHandler,
    ValidateJwtHandler,
    LocalStrategy,
  ],
})
export class AuthModule {}
