import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import { AuthTokenEntityMocked } from '@tests/mocks/modules/auth/domain/auth-token-entity.mock'
import { UserEntityMocked } from '@tests/mocks/modules/user/domain/user-entity.mock'
import { instanceToPlain } from 'class-transformer'

import { SignInUseCase } from '@auth/application/useCases/validation/sign-in.useCase'
import { AuthTokenRepositoryContract } from '@auth/domain/contracts/auth-token-repository.contract'
import { AuthTokenEntity } from '@auth/domain/entities/auth-token.entity'

import { UserEntity } from '@user/domain/entities/user.entity'

describe('SignInUseCase', () => {
  let signInUseCase: SignInUseCase
  let jwtService: jest.Mocked<JwtService>
  let authTokenRepository: jest.Mocked<AuthTokenRepositoryContract>
  let mockUser: UserEntity
  let mockAuthToken: AuthTokenEntity
  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        SignInUseCase,
        {
          provide: 'JWT_SERVICE',
          useValue: {
            sign: jest.fn(),
            decode: jest.fn(),
          },
        },
        {
          provide: AuthTokenRepositoryContract.REPOSITORY_INJECTOR,
          useValue: {
            findByToken: jest.fn(),
            upsert: jest.fn(),
          },
        },
      ],
    }).compile()

    signInUseCase = moduleRef.get(SignInUseCase)
    jwtService = moduleRef.get('JWT_SERVICE')
    authTokenRepository = moduleRef.get(
      AuthTokenRepositoryContract.REPOSITORY_INJECTOR,
    )
    mockUser = await UserEntityMocked()
    mockAuthToken = AuthTokenEntityMocked()
  })

  it('should return a success response if the token already exists', async () => {
    jwtService.sign.mockReturnValue(mockAuthToken.token)
    jwtService.decode.mockReturnValue({
      iat: 1234567890,
      exp: 1234567890 + 3600,
    })
    authTokenRepository.findByToken.mockResolvedValue(mockAuthToken)

    const result = await signInUseCase.resolve({ user: mockUser })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({
      message: 'Login efetuado com sucesso!',
      success: true,
      user: instanceToPlain(mockUser),
      token: mockAuthToken.token,
    })
    expect(authTokenRepository.upsert).not.toHaveBeenCalled()
  })

  it('should create a new token and return a success response if the token does not exist', async () => {
    jwtService.sign.mockReturnValue('test')
    jwtService.decode.mockReturnValue({
      iat: 1234567890,
      exp: 1234567890 + 3600,
    })
    authTokenRepository.findByToken.mockResolvedValue(null)

    const result = await signInUseCase.resolve({ user: mockUser })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({
      message: 'Login efetuado com sucesso!',
      success: true,
      token: 'test',
      user: instanceToPlain(mockUser),
    })
    expect(authTokenRepository.upsert).toHaveBeenCalledWith(
      expect.any(AuthTokenEntity),
    )
  })
})
