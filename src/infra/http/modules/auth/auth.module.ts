import { MiddlewareConsumer, Module } from '@nestjs/common'
import { AuthController } from './auth.controller'
import { JwtStrategy } from '@/domain/auth/strategies/jwt.strategy'
import { LocalStrategy } from '@/domain/auth/strategies/local.strategy'
import { SignInUseCase } from '@/domain/auth/usecases/signInUseCase'
import { ValidateUserUseCase } from '@/domain/auth/usecases/validateUserUseCase'
import { DatabaseModule } from '@/infra/database/database.module'
import { JwtModule } from '@nestjs/jwt'
import { UserModule } from '../user/user.module'
import { SignInDTOValidateMiddleware } from '../../middlewares/signInDTOValidator.middleware'
import { AccessControlService } from './access-control.service'
import { ENVIRONMENT } from '@/config/environment'
import { FindUserUseCase } from '@/domain/user/usecases/find-user'
import { ValidateTokenUseCase } from '@/domain/auth/usecases/validateTokenUseCase'

@Module({
  controllers: [AuthController],
  providers: [
    LocalStrategy,
    JwtStrategy,
    ValidateUserUseCase,
    ValidateTokenUseCase,
    SignInUseCase,
    AccessControlService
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
