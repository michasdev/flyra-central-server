import { UserEntity } from '@user/domain/entities/userEntity'
import { Injectable } from '@nestjs/common'
import { IUserPayload } from '@auth/domain/models/userPayload.model'
import { JwtService } from '@nestjs/jwt'
import { Either, Result, right, UseCaseError } from '@shared/domain/core'
import { UseCaseContract } from '@shared/domain/contracts/services/useCase.contract'
import { AuthTokenRepositoryContract } from '@auth/domain/contracts/authTokenRepository.contract'
import { AuthTokenEntity } from '@auth/domain/entities/authTokenEntity'

interface ISignInUseCaseInput {
  user: UserEntity
}

type TSignInUseCaseOutput = Either<
  Result<UseCaseError>,
  Result<{
    message: string
    success: boolean
    user: UserEntity
    token: string
  }>
>

@Injectable()
export class SignInUseCase
  implements UseCaseContract<ISignInUseCaseInput, TSignInUseCaseOutput>
{
  constructor(
    private readonly jwtService: JwtService,
    private readonly authTokenRepository: AuthTokenRepositoryContract
  ) {}
  async resolve({ user }: ISignInUseCaseInput): Promise<TSignInUseCaseOutput> {
    const payload: IUserPayload = {
      createdAt: new Date(user.createdAt.toJSON()),
      email: user.email,
      name: user.name,
      role: user.role,
      organizationId: user.organizationId,
      sub: user.id
    }

    const jwtToken = this.jwtService.sign(payload)
    const decodedToken = this.jwtService.decode<
      IUserPayload & { iat: number; exp: number }
    >(jwtToken)
    const hasJwtToken = await this.authTokenRepository.findByToken(jwtToken)
    if (hasJwtToken) {
      return right(
        Result.ok({
          message: 'User signed in successfully',
          success: true,
          token: jwtToken,
          user
        })
      )
    }
    
    const authToken = new AuthTokenEntity({
      token: jwtToken,
      userId: user.id,
      isRevoked: false,
      createdAt: new Date(),
      expiresAt: new Date(decodedToken.exp * 1000),
      issuedAt: new Date(decodedToken.iat * 1000)
    })

    await this.authTokenRepository.create(authToken)

    return right(
      Result.ok({
        message: 'User signed in successfully',
        success: true,
        token: jwtToken,
        user
      })
    )
  }
}
