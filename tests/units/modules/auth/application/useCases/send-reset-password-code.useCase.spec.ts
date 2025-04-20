jest.mock('@main/env/environment', () => ({
  ENVIRONMENT: {
    WEB: {
      RESET_PASSWORD_URL: 'https://fake-url.com/reset-password',
    },
  },
}))

import { EventBus, QueryBus } from '@nestjs/cqrs'
import { Test } from '@nestjs/testing'
import { VerificationCodeEntityMocked } from '@tests/mocks/modules/auth/domain/verification-code-entity.mock'
import { UserEntityMocked } from '@tests/mocks/modules/user/domain/user-entity.mock'

import { LoginCodeErrors } from '@auth/application/errors/login-code.errors'
import { ResetPasswordEvent } from '@auth/application/events/reset-password.event'
import { SendResetPasswordCodeUseCase } from '@auth/application/useCases/generation/send-reset-password-code.useCase'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import { VerificationCodeEntity } from '@auth/domain/entities/verification-code.entity'

import { UserEntity } from '@user/domain/entities/user.entity'

describe('SendResetPasswordCodeUseCase', () => {
  let resetPasswordUseCase: SendResetPasswordCodeUseCase
  let queryBus: jest.Mocked<QueryBus>
  let verificationCodeRepository: jest.Mocked<VerificationCodeRepositoryContract>
  let eventBus: jest.Mocked<EventBus<ResetPasswordEvent>>
  let mockUser: UserEntity
  let mockVerificationCode: VerificationCodeEntity

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        {
          provide: SendResetPasswordCodeUseCase.PROVIDER,
          useClass: SendResetPasswordCodeUseCase,
        },
        {
          provide: 'QUERY_BUS',
          useValue: {
            execute: jest.fn(),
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

    resetPasswordUseCase = moduleRef.get(SendResetPasswordCodeUseCase.PROVIDER)
    queryBus = moduleRef.get('QUERY_BUS')
    verificationCodeRepository = moduleRef.get(
      VerificationCodeRepositoryContract.REPOSITORY_INJECTOR,
    )
    eventBus = moduleRef.get('EVENT_BUS')
    mockUser = await UserEntityMocked()
    mockVerificationCode = VerificationCodeEntityMocked()
  })

  it('should return UserNotFound error if user is not found', async () => {
    queryBus.execute.mockResolvedValue(null)

    const result = await resetPasswordUseCase.resolve({
      email: mockUser.email,
      type: 'set',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(LoginCodeErrors.UserNotFound)
  })

  it('should use "set" type when user is not validated', async () => {
    const unverifiedUser: UserEntity = {
      ...mockUser,
      isVerified: false,
    } as UserEntity
    queryBus.execute.mockResolvedValue(unverifiedUser)
    verificationCodeRepository.findByNotExpired.mockResolvedValue(null)

    const result = await resetPasswordUseCase.resolve({
      email: mockUser.email,
      type: 'reset',
    })
    const publishedEvent = eventBus.publish.mock.calls[0][0]
    const url = new URL(publishedEvent.resetLink)
    expect(url.searchParams.get('type')).toBe('set')

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({
      message: 'Email enviado com sucesso',
      success: true,
    })
  })

  it('should reuse an existing non-expired login code', async () => {
    queryBus.execute.mockResolvedValue(mockUser)
    verificationCodeRepository.findByNotExpired.mockResolvedValue(
      mockVerificationCode,
    )

    const result = await resetPasswordUseCase.resolve({
      email: mockUser.email,
      type: 'reset',
    })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({
      message: 'Email enviado com sucesso',
      success: true,
    })
    const publishedEvent = eventBus.publish.mock.calls[0][0]
    const url = new URL(publishedEvent.resetLink)
    expect(url.searchParams.get('code')).toBe(mockVerificationCode.code)
    expect(eventBus.publish).toHaveBeenCalledWith(
      new ResetPasswordEvent(mockUser.id, mockUser.email, url.toString()),
    )
  })

  it('should generate a new reset password code if no non-expired code exists', async () => {
    queryBus.execute.mockResolvedValue(mockUser)
    verificationCodeRepository.findByNotExpired.mockResolvedValue(null)

    const result = await resetPasswordUseCase.resolve({
      email: mockUser.email,
      type: 'reset',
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
