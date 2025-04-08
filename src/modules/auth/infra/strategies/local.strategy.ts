import { Inject, Injectable, UnauthorizedException } from '@nestjs/common'
import { CommandBus } from '@nestjs/cqrs'
import { PassportStrategy } from '@nestjs/passport'
import { Strategy } from 'passport-local'

import { ValidateUserCommand } from '@auth/application/commands/validate-user.command'
import { ValidateUserUseCase } from '@auth/application/useCases/validate-user.useCase'

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(
    @Inject('COMMAND_BUS')
    private readonly commandBus: CommandBus,
  ) {
    super({
      usernameField: 'email',
    })
  }

  async validate(
    email: string,
    password: string,
  ): Promise<ValidateUserUseCase.Output> {
    let user: ValidateUserUseCase.Output
    try {
      user = await this.commandBus.execute(
        new ValidateUserCommand(email, password),
      )
    } catch {
      throw new UnauthorizedException('Invalid credentials')
    }

    return user
  }
}
