import { UseCaseContract } from '@shared/domain/contracts/services/useCase.contract'
import { Either, left, Result, right } from '@shared/domain/core'
import { Injectable } from '@nestjs/common'
import { ValidateTokenErrors } from '@auth/domain/errors/validateTokenErrors'
import { AuthTokenRepositoryContract } from '@auth/domain/contracts/authTokenRepository.contract'

interface IValidateTokenUseCaseInput {
  token: string
  userId: string
}

export type TValidateTokenUseCaseOutput = Either<
  ValidateTokenErrors.InvalidToken,
  Result<boolean>
>

@Injectable()
export class ValidateTokenUseCase
  implements
    UseCaseContract<IValidateTokenUseCaseInput, TValidateTokenUseCaseOutput>
{
  constructor(private readonly authTokenRepository: AuthTokenRepositoryContract) {}

  async resolve({
    token,
    userId
  }: IValidateTokenUseCaseInput): Promise<TValidateTokenUseCaseOutput> {
    const authToken = await this.authTokenRepository.findByToken(token)
    if (authToken && authToken.userId === userId) {
      if(authToken.isRevoked) {
        return left(new ValidateTokenErrors.InvalidToken())
      }

      if(authToken.expiresAt < new Date()) {
        return left(new ValidateTokenErrors.ExpiratedToken())
      }

      return right(Result.ok(true))
    }
    return left(new ValidateTokenErrors.InvalidToken())
  }
}
