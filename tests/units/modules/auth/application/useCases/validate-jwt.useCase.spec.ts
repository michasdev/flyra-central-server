import { faker } from '@faker-js/faker'
import { QueryBus } from '@nestjs/cqrs'
import { Test } from '@nestjs/testing'
import { AuthTokenEntityMocked } from '@tests/mocks/modules/auth/domain/auth-token-entity.mock'
import { UserEntityMocked } from '@tests/mocks/modules/user/domain/user-entity.mock'

import { ValidateJwtErrors } from '@auth/application/errors/validate-jwt.errors'
import { ValidateJwtUseCase } from '@auth/application/useCases/validation/validate-jwt.useCase'
import { AuthTokenRepositoryContract } from '@auth/domain/contracts/auth-token-repository.contract'
import { AuthTokenEntity } from '@auth/domain/entities/auth-token.entity'

import { FindUserQuery } from '@user/application/queries/find-user.query'
import { UserEntity } from '@user/domain/entities/user.entity'

describe('ValidateJwtUseCase', () => {
  let useCase: ValidateJwtUseCase
  let authTokenRepository: jest.Mocked<AuthTokenRepositoryContract>
  let queryBus: jest.Mocked<QueryBus<FindUserQuery>>
  let mockUser: UserEntity
  let mockAuthToken: AuthTokenEntity

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        {
          provide: ValidateJwtUseCase.PROVIDER,
          useClass: ValidateJwtUseCase,
        },
        {
          provide: AuthTokenRepositoryContract.REPOSITORY_INJECTOR,
          useValue: {
            findByToken: jest.fn(),
          },
        },
        {
          provide: 'QUERY_BUS',
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile()

    useCase = moduleRef.get(ValidateJwtUseCase.PROVIDER)
    authTokenRepository = moduleRef.get(
      AuthTokenRepositoryContract.REPOSITORY_INJECTOR,
    )
    queryBus = moduleRef.get('QUERY_BUS')
    mockUser = await UserEntityMocked()
    mockAuthToken = AuthTokenEntityMocked()
  })

  it('should return error when user is not validated', async () => {
    const unverifiedUser: UserEntity = {
      ...mockUser,
      isVerified: false,
    } as UserEntity
    queryBus.execute.mockResolvedValue(unverifiedUser)

    const result = await useCase.resolve({
      token: 'valid-token',
      userId: mockUser.id,
    })
    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ValidateJwtErrors.UserNotValidated)
  })

  it('should return error when doesnt found user', async () => {
    queryBus.execute.mockResolvedValue(null)

    const result = await useCase.resolve({
      token: 'valid-token',
      userId: mockUser.id,
    })
    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ValidateJwtErrors.UserNotFound)
  })

  it('should return error when token is revoked', async () => {
    const revokedAuthToken = {
      ...mockAuthToken,
      isRevoked: true,
      userId: mockUser.id,
    } as AuthTokenEntity
    queryBus.execute.mockResolvedValue(mockUser)
    authTokenRepository.findByToken.mockResolvedValue(revokedAuthToken)

    const result = await useCase.resolve({
      token: revokedAuthToken.token,
      userId: mockUser.id,
    })
    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ValidateJwtErrors.InvalidToken)
  })

  it('should return error when token is expired', async () => {
    const expiredAuthToken = {
      ...mockAuthToken,
      expiresAt: faker.date.past(),
      userId: mockUser.id,
    } as AuthTokenEntity
    queryBus.execute.mockResolvedValue(mockUser)
    authTokenRepository.findByToken.mockResolvedValue(expiredAuthToken)
    const result = await useCase.resolve({
      token: expiredAuthToken.token,
      userId: mockUser.id,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ValidateJwtErrors.InvalidToken)
  })
})
