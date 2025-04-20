import { CommandBus, EventBus, QueryBus } from '@nestjs/cqrs'
import { Test } from '@nestjs/testing'
import { VerificationCodeEntityMocked } from '@tests/mocks/modules/auth/domain/verification-code-entity.mock'
import { UserEntityMocked } from '@tests/mocks/modules/user/domain/user-entity.mock'

import { LoginCodeErrors } from '@auth/application/errors/login-code.errors'
import { LoginCodeGeneratedEvent } from '@auth/application/events/login-code-generated.event'
import { SendLoginCodeUseCase } from '@auth/application/useCases/generation/send-login-code.useCase'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import { VerificationCodeEntity } from '@auth/domain/entities/verification-code.entity'

import { UserEntity } from '@user/domain/entities/user.entity'

describe('SendLoginCodeUseCase', () => {
  let sendLoginCodeUseCase: SendLoginCodeUseCase
  let queryBus: jest.Mocked<QueryBus>
  let verificationCodeRepository: jest.Mocked<VerificationCodeRepositoryContract>
  let eventBus: jest.Mocked<EventBus>
  let commandBus: jest.Mocked<CommandBus>
  let mockUser: UserEntity
  let mockVerificationCode: VerificationCodeEntity

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        {
          provide: SendLoginCodeUseCase.PROVIDER,
          useClass: SendLoginCodeUseCase,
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
        {
          provide: 'COMMAND_BUS',
          useValue: {
            execute: jest.fn(),
          },
        },
      ],
    }).compile()

    sendLoginCodeUseCase = moduleRef.get(SendLoginCodeUseCase.PROVIDER)
    queryBus = moduleRef.get('QUERY_BUS')
    verificationCodeRepository = moduleRef.get(
      VerificationCodeRepositoryContract.REPOSITORY_INJECTOR,
    )
    eventBus = moduleRef.get('EVENT_BUS')
    commandBus = moduleRef.get('COMMAND_BUS')
    mockUser = await UserEntityMocked()
    mockVerificationCode = VerificationCodeEntityMocked()
  })

  it('should return UserNotFound error if user is not found', async () => {
    queryBus.execute.mockResolvedValue(null)

    const result = await sendLoginCodeUseCase.resolve({
      email: mockUser.email,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(LoginCodeErrors.UserNotFound)
  })

  it('should call reset password command return UserNotValidated error if user is not verified', async () => {
    const unverifiedUser: UserEntity = {
      ...mockUser,
      isVerified: false,
    } as UserEntity
    queryBus.execute.mockResolvedValue(unverifiedUser)

    const result = await sendLoginCodeUseCase.resolve({
      email: mockUser.email,
    })
    expect(commandBus.execute).toHaveBeenCalled()
    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(LoginCodeErrors.UserNotValidated)
  })

  it('should reuse an existing non-expired login code', async () => {
    queryBus.execute.mockResolvedValue(mockUser)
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
    queryBus.execute.mockResolvedValue(mockUser)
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
