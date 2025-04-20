import { Inject, Injectable, UnauthorizedException } from '@nestjs/common'
import { CommandBus } from '@nestjs/cqrs'
import { PassportStrategy } from '@nestjs/passport'
import { FastifyRequest } from 'fastify'
import { ExtractJwt, Strategy } from 'passport-jwt'

import { ENVIRONMENT } from '@main/env/environment'

import { ValidateJwtCommand } from '@auth/application/commands/validate-jwt.command'
import { ValidateJwtUseCase } from '@auth/application/useCases/validation/validate-jwt.useCase'
import { TJwtUserDTO } from '@auth/infra/strategies/jwt-user.dto'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    @Inject('COMMAND_BUS')
    private readonly commandBus: CommandBus,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: ENVIRONMENT.JWT.SECRET,
      passReqToCallback: true,
    })
  }
  async validate(req: FastifyRequest, payload: TJwtUserDTO) {
    const authHeader = req.headers['authorization']
    if (!authHeader) {
      throw new UnauthorizedException({
        message: 'Authorization header not found',
      })
    }

    const rawToken = authHeader.split(' ')[1]
    const output: ValidateJwtUseCase.Output = await this.commandBus.execute(
      new ValidateJwtCommand(rawToken, payload.sub),
    ) // se der erro ja cai no throw desse metodo

    const { email, name, organizationId, role } = output.user
    const jwtPayloadUser = {
      id: payload.sub,
      email,
      name,
      organizationId,
      role,
      createdAt: payload.createdAt,
    }

    return jwtPayloadUser
  }
}
