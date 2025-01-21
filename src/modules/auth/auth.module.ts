import { Logger, MiddlewareConsumer, Module } from '@nestjs/common'
import { AuthController } from '@auth/presentation/controllers/auth.controller'
import { JwtStrategy } from '@auth/infra/strategies/jwt.strategy'
import { LocalStrategy } from '@auth/infra/strategies/local.strategy'
import { SignInUseCase } from '@auth/application/usecases/signInUseCase'
import { ValidateUserUseCase } from '@auth/application/usecases/validateUserUseCase'
import { DatabaseModule } from '@database/database.module'
import { JwtModule } from '@nestjs/jwt'
import { UserModule } from '@user/user.module'
import { SignInDTOValidateMiddleware } from '@auth/presentation/middlewares/signInDTOValidator.middleware'
import { AccessControlService } from '@auth/domain/services/access-control.service'
import { ENVIRONMENT } from '@config/environment'
import { ValidateTokenUseCase } from '@auth/application/usecases/validateTokenUseCase'
import { RemoveExpiredTokensJob } from '@auth/infra/jobs/removeExpiredTokens.job'

@Module({
  controllers: [AuthController],
  providers: [
    LocalStrategy,
    JwtStrategy,
    ValidateUserUseCase,
    ValidateTokenUseCase,
    SignInUseCase,
    AccessControlService,
    RemoveExpiredTokensJob,
    Logger
  ],
  imports: [
    DatabaseModule,
    UserModule,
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
