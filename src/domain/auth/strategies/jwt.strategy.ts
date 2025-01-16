import { ExtractJwt, Strategy } from 'passport-jwt'
import { PassportStrategy } from '@nestjs/passport'
import { Injectable, UnauthorizedException } from '@nestjs/common'
import { IUserPayload } from '../models/userPayload.model'
import { ENVIRONMENT } from '@/config/environment'
import { FindUserUseCase } from '@/domain/user/usecases/find-user'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly findUserUseCase: FindUserUseCase) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: ENVIRONMENT.JWT.SECRET
    })
  }

  async validate({ sub, ...payload }: IUserPayload) {
    const user = await this.findUserUseCase.run({ id: sub })
    if (user.isLeft()) {
      throw new UnauthorizedException('User not found')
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
    return jwtPayloadUser;
  }
}
