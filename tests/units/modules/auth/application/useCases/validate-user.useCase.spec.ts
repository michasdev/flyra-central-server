import { QueryBus } from '@nestjs/cqrs'
import { Test } from '@nestjs/testing'
import { UserEntityMocked } from '@tests/mocks/modules/user/domain/user-entity.mock'

import { ValidateUserErrors } from '@auth/application/errors/validate-user.errors'
import { ValidateUserUseCase } from '@auth/application/useCases/validation/validate-user.useCase'

import { FindUserQuery } from '@user/application/queries/find-user.query'
import { UserEntity } from '@user/domain/entities/user.entity'

describe('ValidateUserUseCase', () => {
  let useCase: ValidateUserUseCase
  let queryBus: jest.Mocked<QueryBus<FindUserQuery>>
  let mockUser: UserEntity

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        {
          provide: ValidateUserUseCase.PROVIDER,
          useClass: ValidateUserUseCase,
        },
        {
          provide: 'QUERY_BUS',
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile()
    useCase = moduleRef.get(ValidateUserUseCase.PROVIDER)
    queryBus = moduleRef.get('QUERY_BUS')
    mockUser = await UserEntityMocked()
  })

  it('should return error when user is not validated', async () => {
    const unverifiedUser: UserEntity = {
      ...mockUser,
      isVerified: false,
    } as UserEntity
    queryBus.execute.mockResolvedValue(unverifiedUser)

    const result = await useCase.resolve({
      email: mockUser.email,
      password: 'valid-password',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ValidateUserErrors.UserNotValidated)
  })

  it('should return error when user is not found', async () => {
    queryBus.execute.mockResolvedValue(null)

    const result = await useCase.resolve({
      email: mockUser.email,
      password: 'password',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ValidateUserErrors.InvalidCredentials)
  })

  it('should return error when password is incorrect', async () => {
    queryBus.execute.mockResolvedValue(mockUser)

    const result = await useCase.resolve({
      email: mockUser.email,
      password: 'invalid-password',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ValidateUserErrors.InvalidCredentials)
  })

  it('should return user when credentials are valid', async () => {
    queryBus.execute.mockResolvedValue(mockUser)

    const result = await useCase.resolve({
      email: mockUser.email,
      password: 'valid-password',
    })
    expect(result.isLeft()).toBe(false)
    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({
      message: 'User validated successfully',
      success: true,
      user: mockUser,
    })
  })
})
