import { AuthTokenRepositoryContract } from '@/domain/auth/contracts/authTokenRepository.contract'
import { AuthTokenEntity } from '@domain/auth/entities/authTokenEntity'

export class FakeAuthTokenRepository implements AuthTokenRepositoryContract {
  public AuthTokens: AuthTokenEntity[] = []

  findByUserId(userId: string): Promise<AuthTokenEntity | null> {
    return Promise.resolve(
      this.AuthTokens.find((AuthToken) => AuthToken.userId === userId) || null
    )
  }

  findByToken(token: string): Promise<AuthTokenEntity | null> {
    return Promise.resolve(
      this.AuthTokens.find((AuthToken) => AuthToken.token === token) || null
    )
  }
  findById(id: string): Promise<AuthTokenEntity | null> {
    return Promise.resolve(
      this.AuthTokens.find((AuthToken) => AuthToken.id === id) || null
    )
  }
  update(AuthToken: AuthTokenEntity): Promise<void> {
    const { id, ...toUpdateProps } = AuthToken
    this.AuthTokens.map((AuthToken) =>
      AuthToken.id === id ? { ...AuthToken, ...toUpdateProps } : AuthToken
    )
    return Promise.resolve()
  }
  create(AuthToken: AuthTokenEntity): Promise<void> {
    this.AuthTokens.push(AuthToken)
    return Promise.resolve()
  }
}
