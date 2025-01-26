import { Test, TestingModule } from '@nestjs/testing'
import { Logger } from '@nestjs/common'
import { RemoveExpiredVerificationCodesJob } from '@auth/infra/jobs/removeExpiredVerificationCodes'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verificationCodeRepository.contract'

describe('RemoveExpiredVerificationCodesJob', () => {
  let removeExpiredVerificationCodesJob: RemoveExpiredVerificationCodesJob
  let verificationCodeRepositoryMock: jest.Mocked<VerificationCodeRepositoryContract>
  let loggerMock: Logger

  beforeEach(async () => {
    verificationCodeRepositoryMock = {
      deleteExpired: jest.fn()
    } as unknown as jest.Mocked<VerificationCodeRepositoryContract>

    loggerMock = {
      log: jest.fn()
    } as any

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RemoveExpiredVerificationCodesJob,
        {
          provide: VerificationCodeRepositoryContract,
          useValue: verificationCodeRepositoryMock
        },
        { provide: Logger, useValue: loggerMock }
      ]
    }).compile()

    removeExpiredVerificationCodesJob = module.get<RemoveExpiredVerificationCodesJob>(
      RemoveExpiredVerificationCodesJob
    )
  })

  it('should delete expired verification codes and log the result', async () => {
    const deletedCodesCount = 5
    verificationCodeRepositoryMock.deleteExpired.mockResolvedValue(
      deletedCodesCount
    )

    await removeExpiredVerificationCodesJob.handleCron()

    expect(verificationCodeRepositoryMock.deleteExpired).toHaveBeenCalled()

    expect(loggerMock.log).toHaveBeenCalledWith(
      `Deleted ${deletedCodesCount} expired codes`,
      RemoveExpiredVerificationCodesJob.name
    )
  })

  it('should handle case where no verification codes are deleted', async () => {
    const deletedCodesCount = 0
    verificationCodeRepositoryMock.deleteExpired.mockResolvedValue(
      deletedCodesCount
    )

    await removeExpiredVerificationCodesJob.handleCron()

    expect(verificationCodeRepositoryMock.deleteExpired).toHaveBeenCalled()

    expect(loggerMock.log).toHaveBeenCalledWith(
      `Deleted ${deletedCodesCount} expired codes`,
      RemoveExpiredVerificationCodesJob.name
    )
  })
})
