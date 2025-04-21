import { CommandBus, QueryBus } from '@nestjs/cqrs'
import { Test } from '@nestjs/testing'
import { VerificationCodeEntityMocked } from '@tests/mocks/modules/auth/domain/verification-code-entity.mock'
import { UserEntityMocked } from '@tests/mocks/modules/user/domain/user-entity.mock'

import { ResetPasswordCommand } from '@auth/application/commands/reset-password.command'
import { SignInCommand } from '@auth/application/commands/sign-in.command'
import { CommonAuthErrors } from '@auth/application/errors/common.errors'
import { ValidateOTPLoginUseCase } from '@auth/application/useCases/validation/validate-otp-login.useCase'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import { VerificationCodeEntity } from '@auth/domain/entities/verification-code.entity'

import { UserEntity } from '@user/domain/entities/user.entity'

describe('ValidatOTPLogin', () => {
  let useCase: ValidateOTPLoginUseCase
  let queryBus: jest.Mocked<QueryBus>
  let commandBus: jest.Mocked<CommandBus>
  let verificationCodeRepo: jest.Mocked<VerificationCodeRepositoryContract>
  let mockUser: UserEntity
  let mockVerificationCode: VerificationCodeEntity
  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        ValidateOTPLoginUseCase,
        {
          provide: VerificationCodeRepositoryContract.REPOSITORY_INJECTOR,
          useValue: {
            findByNotExpired: jest.fn(),
            upsert: jest.fn(),
          },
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
      ],
    }).compile()

    useCase = moduleRef.get(ValidateOTPLoginUseCase)
    queryBus = moduleRef.get('QUERY_BUS')
    commandBus = moduleRef.get('COMMAND_BUS')
    verificationCodeRepo = moduleRef.get(
      VerificationCodeRepositoryContract.REPOSITORY_INJECTOR,
    )
    mockUser = await UserEntityMocked()
    mockVerificationCode = VerificationCodeEntityMocked()
  })

  it('should return UserNotFound if user does not exist', async () => {
    queryBus.execute.mockResolvedValue(null)

    const result = await useCase.resolve({
      email: mockUser.email,
      code: mockVerificationCode.code,
    })

    expect(result.value).toBeInstanceOf(CommonAuthErrors.UserNotFound)
  })

  it('should return UserNotValidated if user is not verified', async () => {
    const unverifiedUser = await UserEntityMocked({
      isVerified: false,
    })

    queryBus.execute.mockResolvedValue(unverifiedUser)

    const commandSpy = jest.spyOn(commandBus, 'execute')

    const result = await useCase.resolve({
      email: unverifiedUser.email,
      code: '123456',
    })

    expect(commandSpy).toHaveBeenCalledWith(
      new ResetPasswordCommand(unverifiedUser.email, 'set'),
    )
    expect(result.value).toBeInstanceOf(CommonAuthErrors.UserNotValidated)
  })

  it('should return InvalidOrExpiredCode if code is wrong or expired', async () => {
    const wrongCodeMock = VerificationCodeEntityMocked({
      code: 'wrong-code',
      used: false,
    })

    queryBus.execute.mockResolvedValue(mockUser)
    verificationCodeRepo.findByNotExpired.mockResolvedValue(wrongCodeMock)

    const result = await useCase.resolve({
      email: mockUser.email,
      code: mockVerificationCode.code, // codigo diferente
    })

    expect(result.value).toBeInstanceOf(CommonAuthErrors.InvalidOrExpiredCode)
  })

  it('should sign in and mark code as used if everything is valid', async () => {
    const validCode = VerificationCodeEntityMocked({
      code: '123456',
      used: false,
    })

    queryBus.execute.mockResolvedValue(mockUser)
    verificationCodeRepo.findByNotExpired.mockResolvedValue(validCode)

    const upsertSpy = jest.spyOn(verificationCodeRepo, 'upsert')
    const signInResult = { accessToken: 'jwt' }
    const commandSpy = jest
      .spyOn(commandBus, 'execute')
      .mockResolvedValue(signInResult as any)

    const result = await useCase.resolve({
      email: mockUser.email,
      code: '123456',
    })

    expect(upsertSpy).toHaveBeenCalled()
    expect(commandSpy).toHaveBeenCalledWith(new SignInCommand(mockUser))
    expect(result.value).toEqual(signInResult)
  })
})
