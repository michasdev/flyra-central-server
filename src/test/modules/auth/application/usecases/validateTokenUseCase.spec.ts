import { FakeAuthTokenRepository } from '@test/modules/auth/infra/repositories/fakeAuthTokenRepository'
import { ValidateTokenUseCase } from '@auth/application/usecases/validateTokenUseCase'
import { AuthTokenEntity } from '@auth/domain/entities/authTokenEntity'

describe('ValidateTokenUseCase', () => {
  let validateTokenUseCase: ValidateTokenUseCase
  let authTokenRepository: FakeAuthTokenRepository
  beforeEach(() => {
    authTokenRepository = new FakeAuthTokenRepository()
    validateTokenUseCase = new ValidateTokenUseCase(authTokenRepository)
  })

  it('should return invalid token if token does not exist', async () => {
    const mock = jest
      .spyOn(authTokenRepository, 'findByToken')
      .mockResolvedValueOnce(null)

    const result = await validateTokenUseCase.resolve({
      token: 'fakeToken',
      userId: 'fakeUserId'
    })
    const resolvedValue = await mock.mock.results[0].value
    expect(resolvedValue).toBeNull()

    expect(result.isLeft()).toBeTruthy()
    expect(result.isRight()).toBeFalsy()

    if (result.isLeft()) {
      expect(result.value.errorValue().message).toBe('Token jwt inválido')
    }
  })

  it('should return invalid token if token is expired', async () => {
    const fakeAuthToken: AuthTokenEntity = new AuthTokenEntity({
      createdAt: new Date(Date.now() - 60000),
      expiresAt: new Date(Date.now() - 30000),
      isRevoked: false,
      issuedAt: new Date(Date.now() - 60000),
      token: 'faketokenjwt',
      userId: 'fakeUserId'
    })

    authTokenRepository.AuthTokens.push(fakeAuthToken)

    const result = await validateTokenUseCase.resolve({
      token: 'faketokenjwt',
      userId: 'fakeUserId'
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.isRight()).toBeFalsy()

    if (result.isLeft()) {
      expect(result.value.errorValue().message).toBe('Token jwt expirado')
    }
  })

  it('should return invalid token if token is revoked', async () => {
    const fakeAuthToken: AuthTokenEntity = new AuthTokenEntity({
        createdAt: new Date(),
        expiresAt: new Date(),
        isRevoked: true,
        issuedAt: new Date(),
        token: 'faketokenjwt',
        userId: 'fakeUserId'
      })
  
      authTokenRepository.AuthTokens.push(fakeAuthToken)
  
      const result = await validateTokenUseCase.resolve({
        token: 'faketokenjwt',
        userId: 'fakeUserId'
      })
  
      expect(result.isLeft()).toBeTruthy()
      expect(result.isRight()).toBeFalsy()
  
      if (result.isLeft()) {
        expect(result.value.errorValue().message).toBe('Token jwt inválido')
      }
  })
})
