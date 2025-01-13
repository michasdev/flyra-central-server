import { ExtractJwt, Strategy } from 'passport-jwt'
import { PassportStrategy } from '@nestjs/passport'
import { Injectable } from '@nestjs/common'
import { IUserPayload } from '../models/userPayload.model'
import { ENVIRONMENT } from '@/config/environment'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: ENVIRONMENT.JWT.SECRET
    })
  }

  async validate({ sub, ...payload }: IUserPayload) {
    return { id: sub, ...payload }
  }
}
