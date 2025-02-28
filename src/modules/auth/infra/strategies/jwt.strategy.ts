import { ExtractJwt, Strategy } from 'passport-jwt'
import { PassportStrategy } from '@nestjs/passport'
import { Injectable, UnauthorizedException } from '@nestjs/common'
import { IUserPayload } from '@auth/domain/models/userPayload.model'
import { ENVIRONMENT } from '@config/environment'
import { FindUserUseCase } from '@user/application/usecases/find-user'
import { ValidateTokenUseCase } from '@auth/application/usecases/validateTokenUseCase'
import { Request } from 'express'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly findUserUseCase: FindUserUseCase,
    private readonly validateTokenUseCase: ValidateTokenUseCase
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: ENVIRONMENT.JWT.SECRET,
      passReqToCallback: true
    })
  }

  async validate(req: Request, { sub, ...payload }: IUserPayload) {
    const authHeader = req.headers['authorization']
    if (!authHeader) {
      throw new UnauthorizedException('Authorization header not found')
    }

    const rawToken = authHeader.split(' ')[1]
    const user = await this.findUserUseCase.resolve({ id: sub })

    if (user.isLeft()) {
      throw new UnauthorizedException('User not found')
    }

    const isValidJwt = await this.validateTokenUseCase.resolve({
      token: rawToken,
      userId: sub
    })
    
    if (isValidJwt.isLeft()) {
      throw new UnauthorizedException(isValidJwt.value.errorValue().message)
    }

    const { email, name, organizationId, role } = user.value.getResult().user
    const jwtPayloadUser = {
      id: sub,
      email,
      name,
      organizationId,
      role,
      createdAt: payload.createdAt
    }

    return jwtPayloadUser
  }
}
