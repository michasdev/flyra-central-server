import { Strategy } from 'passport-local'
import { PassportStrategy } from '@nestjs/passport'
import { Injectable, UnauthorizedException } from '@nestjs/common'
import { ValidateUserUseCase } from '@auth/application/usecases/validateUserUseCase'
import { CheckResultInterceptor } from '@shared/domain/core/checkResult.interceptor'
import { UserEntity } from '@user/domain/entities/userEntity'
import { Result } from '@shared/domain/core'

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private validateUserUseCase: ValidateUserUseCase) {
    super({
      usernameField: 'email'
    })
  }

  async validate(email: string, password: string): Promise<Result<UserEntity>> {
    const user = await this.validateUserUseCase.resolve({ email, password })
    return CheckResultInterceptor(user)
  }

  private isNumeric(value: string): boolean {
    return /^[0-9]+$/.test(value); // Checa se o valor é numérico
  }
}
