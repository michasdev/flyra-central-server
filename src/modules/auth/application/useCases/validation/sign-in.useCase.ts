import { Inject } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { instanceToPlain } from 'class-transformer'
import { randomUUID } from 'node:crypto'

import { UseCaseContract } from '@shared/domain/contracts'
import { right } from '@shared/domain/core'
import { BaseProjectError } from '@shared/domain/protocols/baseProjectErrors'

import { AuthTokenRepositoryContract } from '@auth/domain/contracts/auth-token-repository.contract'
import { AuthTokenEntity } from '@auth/domain/entities/auth-token.entity'
import { TJwtUserDTO } from '@auth/infra/strategies/jwt-user.dto'

import { TUserEntityProps, UserEntity } from '@user/domain/entities/user.entity'

type Errors = BaseProjectError
export class SignInUseCase
  implements UseCaseContract<SignInUseCase.Input, SignInUseCase.Output, Errors>
{
  constructor(
    @Inject('JWT_SERVICE')
    private readonly jwtService: JwtService,
    @Inject(AuthTokenRepositoryContract.REPOSITORY_INJECTOR)
    private readonly authTokenRepository: AuthTokenRepositoryContract,
  ) {}

  async resolve({
    user,
  }: SignInUseCase.Input): UseCaseContract.toResult<
    SignInUseCase.Output,
    Errors
  > {
    const payload: TJwtUserDTO = {
      createdAt: user.createdAt,
      email: user.email,
      name: user.name,
      organizationId: user.organizationId,
      role: user.role,
      sub: user.id,
    }

    const jwtToken = this.jwtService.sign(payload)
    const decodedToken = this.jwtService.decode<
      TJwtUserDTO & { iat: number; exp: number }
    >(jwtToken)
    const hasJwtToken = await this.authTokenRepository.findByToken(jwtToken)
    if (hasJwtToken) {
      return right({
        message: 'Login efetuado com sucesso!',
        success: true,
        token: jwtToken,
        user: instanceToPlain(user) as TUserEntityProps,
      })
    }

    const authToken = new AuthTokenEntity({
      id: randomUUID(),
      token: jwtToken,
      userId: user.id,
      isRevoked: false,
      createdAt: new Date(),
      expiresAt: new Date(decodedToken.exp * 1000),
      issuedAt: new Date(decodedToken.iat * 1000),
    })

    await this.authTokenRepository.upsert(authToken)
    return right({
      message: 'Login efetuado com sucesso!',
      success: true,
      token: jwtToken,
      user: instanceToPlain(user) as TUserEntityProps,
    })
  }
}

export namespace SignInUseCase {
  export const PROVIDER = Symbol('SignInUseCase')

  export type Input = {
    user: UserEntity
  }

  export type Output = {
    message: string
    success: boolean
    user: TUserEntityProps
    token: string
  }
}
