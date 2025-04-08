import { EventBus } from '@nestjs/cqrs'
import { Test } from '@nestjs/testing'
import { VerificationCodeEntityMocked } from '@tests/mocks/modules/auth/domain/verification-code-entity.mock'
import { UserEntityMocked } from '@tests/mocks/modules/user/domain/user-entity.mock'

import { LoginCodeErrors } from '@auth/application/errors/login-code.errors'
import { LoginCodeGeneratedEvent } from '@auth/application/events/login-code-generated.event'
import { SendLoginCodeUseCase } from '@auth/application/useCases/send-login-code.useCase'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import { VerificationCodeEntity } from '@auth/domain/entities/verification-code.entity'

import { UserRepositoryContract } from '@user/domain/contracts/repositories/user-repository.contract'
import { UserEntity } from '@user/domain/entities/user.entity'

describe('SendLoginCodeUseCase', () => {
  let sendLoginCodeUseCase: SendLoginCodeUseCase
  let userRepository: jest.Mocked<UserRepositoryContract>
  let verificationCodeRepository: jest.Mocked<VerificationCodeRepositoryContract>
  let eventBus: jest.Mocked<EventBus>
  let mockUser: UserEntity
  let mockVerificationCode: VerificationCodeEntity

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        SendLoginCodeUseCase,
        {
          provide: UserRepositoryContract.REPOSITORY_INJECTOR,
          useValue: {
            find: jest.fn(),
          },
        },
        {
          provide: VerificationCodeRepositoryContract.REPOSITORY_INJECTOR,
          useValue: {
            findByNotExpired: jest.fn(),
            upsert: jest.fn(),
          },
        },
        {
          provide: 'EVENT_BUS',
          useValue: {
            publish: jest.fn(),
          },
        },
      ],
    }).compile()

    sendLoginCodeUseCase = moduleRef.get(SendLoginCodeUseCase)
    userRepository = moduleRef.get(UserRepositoryContract.REPOSITORY_INJECTOR)
    verificationCodeRepository = moduleRef.get(
      VerificationCodeRepositoryContract.REPOSITORY_INJECTOR,
    )
    eventBus = moduleRef.get('EVENT_BUS')
    mockUser = UserEntityMocked()
    mockVerificationCode = VerificationCodeEntityMocked()
  })

  it('should return UserNotFound error if user is not found', async () => {
    userRepository.find.mockResolvedValue(null)

    const result = await sendLoginCodeUseCase.resolve({
      email: mockUser.email,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(LoginCodeErrors.UserNotFound)
  })

  it('should return UserNotValidated error if user is not verified', async () => {
    const unverifiedUser: UserEntity = {
      ...mockUser,
      isVerified: false,
    } as UserEntity
    userRepository.find.mockResolvedValue(unverifiedUser)

    const result = await sendLoginCodeUseCase.resolve({
      email: mockUser.email,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(LoginCodeErrors.UserNotValidated)
  })

  it('should reuse an existing non-expired login code', async () => {
    userRepository.find.mockResolvedValue(mockUser)
    verificationCodeRepository.findByNotExpired.mockResolvedValue(
      mockVerificationCode,
    )

    const result = await sendLoginCodeUseCase.resolve({
      email: mockUser.email,
    })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({
      message: 'Email enviado com sucesso',
      success: true,
    })
    expect(eventBus.publish).toHaveBeenCalledWith(
      new LoginCodeGeneratedEvent(
        mockUser.id,
        mockUser.email,
        mockVerificationCode.code,
      ),
    )
  })

  it('should generate a new login code if no non-expired code exists', async () => {
    userRepository.find.mockResolvedValue(mockUser)
    verificationCodeRepository.findByNotExpired.mockResolvedValue(null)

    const result = await sendLoginCodeUseCase.resolve({
      email: mockUser.email,
    })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({
      message: 'Email enviado com sucesso',
      success: true,
    })
    expect(verificationCodeRepository.upsert).toHaveBeenCalled()
    expect(eventBus.publish).toHaveBeenCalled()
  })
})
