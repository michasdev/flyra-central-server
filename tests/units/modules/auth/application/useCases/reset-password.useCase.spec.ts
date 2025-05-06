import { CommandBus, QueryBus } from '@nestjs/cqrs'
import { Test } from '@nestjs/testing'
import { VerificationCodeEntityMocked } from '@tests/mocks/modules/auth/domain/verification-code-entity.mock'
import { UserEntityMocked } from '@tests/mocks/modules/user/domain/user-entity.mock'

import { CommonAuthErrors } from '@auth/application/errors/common.errors'
import { ResetPasswordUseCase } from '@auth/application/useCases/validation/reset-password.useCase'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import { VerificationCodeEntity } from '@auth/domain/entities/verification-code.entity'

import { UpdateUserCommand } from '@user/application/commands/update-user.command'
import { UserEntity } from '@user/domain/entities/user.entity'

jest.mock('bcrypt', () => ({
  hash: jest.fn().mockResolvedValue('hashed_password'),
}))

describe('ResetPasswordUseCase', () => {
  let useCase: ResetPasswordUseCase
  let queryBus: jest.Mocked<QueryBus>
  let commandBus: jest.Mocked<CommandBus>
  let verificationCodeRepository: jest.Mocked<VerificationCodeRepositoryContract>
  let mockUser: UserEntity
  let mockVerificationCode: VerificationCodeEntity

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        {
          provide: ResetPasswordUseCase.PROVIDER,
          useClass: ResetPasswordUseCase,
        },
        {
          provide: 'QUERY_BUS',
          useValue: {
            execute: jest.fn(),
          },
        },
        {
          provide: 'COMMAND_BUS',
          useValue: {
            execute: jest.fn(),
          },
        },
        {
          provide: VerificationCodeRepositoryContract.REPOSITORY_INJECTOR,
          useValue: {
            findByCode: jest.fn(),
            upsert: jest.fn(),
          },
        },
      ],
    }).compile()

    useCase = moduleRef.get(ResetPasswordUseCase.PROVIDER)
    queryBus = moduleRef.get('QUERY_BUS')
    commandBus = moduleRef.get('COMMAND_BUS')
    verificationCodeRepository = moduleRef.get(
      VerificationCodeRepositoryContract.REPOSITORY_INJECTOR,
    )
    mockUser = await UserEntityMocked()
    mockVerificationCode = VerificationCodeEntityMocked()
  })

  it('should return InvalidOrExpiredCode error if code is invalid', async () => {
    verificationCodeRepository.findByCode.mockResolvedValue(null)

    const result = await useCase.resolve({
      code: 'invalid-code',
      password: 'new-password',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(CommonAuthErrors.InvalidOrExpiredCode)
  })

  it('should return InvalidOrExpiredCode error if code is expired or used', async () => {
    const expiredCode = VerificationCodeEntityMocked({
      used: true,
      expiresAt: new Date(Date.now() - 1000),
    })

    verificationCodeRepository.findByCode.mockResolvedValue(expiredCode)

    const result = await useCase.resolve({
      code: expiredCode.code,
      password: 'new-password',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(CommonAuthErrors.InvalidOrExpiredCode)
  })

  it('should return UserNotFound error if user does not exist', async () => {
    verificationCodeRepository.findByCode.mockResolvedValue(
      mockVerificationCode,
    )
    queryBus.execute.mockResolvedValue(null)

    const result = await useCase.resolve({
      code: mockVerificationCode.code,
      password: 'new-password',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(CommonAuthErrors.UserNotFound)
  })

  it('should reset the password and return success message', async () => {
    verificationCodeRepository.findByCode.mockResolvedValue(
      mockVerificationCode,
    )
    queryBus.execute.mockResolvedValue(mockUser)

    const result = await useCase.resolve({
      code: mockVerificationCode.code,
      password: 'new-password',
    })

    expect(result.isRight()).toBe(true)
    expect(verificationCodeRepository.upsert).toHaveBeenCalled()
    expect(commandBus.execute).toHaveBeenCalledWith(
      expect.any(UpdateUserCommand),
    )
    expect(result.value).toEqual({
      message: 'Senha alterada com sucesso!',
      success: true,
    })
  })
})
