import { Test } from '@nestjs/testing'

import { LogService } from '@shared/infra/utils/logger'

import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import { RemoveExpiredVerificationCodesJob } from '@auth/infra/jobs/remove-expired-verification-codes.job'

describe('RemoveExpiredVerificationCodesJob', () => {
  let job: RemoveExpiredVerificationCodesJob
  let verificationCodeRepository: jest.Mocked<VerificationCodeRepositoryContract>
  let logMock: LogService
  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        RemoveExpiredVerificationCodesJob,
        {
          provide: VerificationCodeRepositoryContract.REPOSITORY_INJECTOR,
          useValue: {
            findByNotExpired: jest.fn(),
            upsert: jest.fn(),
            deleteExpired: jest.fn(),
          },
        },
        {
          provide: 'LOG_SERVICE',
          useValue: {
            log: jest.fn(),
          },
        },
      ],
    }).compile()

    job = moduleRef.get(RemoveExpiredVerificationCodesJob)
    verificationCodeRepository = moduleRef.get(
      VerificationCodeRepositoryContract.REPOSITORY_INJECTOR,
    )
    logMock = moduleRef.get('LOG_SERVICE')
  })

  it('should delete expired tokens and log the result', async () => {
    const deletedTokensCount = 5
    verificationCodeRepository.deleteExpired.mockResolvedValue({
      totalDeleted: deletedTokensCount,
    })

    await job.handleCron()
    expect(verificationCodeRepository.deleteExpired).toHaveBeenCalled()
    expect(verificationCodeRepository.deleteExpired).toHaveBeenCalledTimes(1)

    expect(logMock.log).toHaveBeenCalledWith(
      `Deleted ${deletedTokensCount} expired Verification Codes`,
    )
  })

  it('should handle case where no tokens are deleted', async () => {
    const deletedTokensCount = 0
    verificationCodeRepository.deleteExpired.mockResolvedValue({
      totalDeleted: deletedTokensCount,
    })

    await job.handleCron()
    expect(verificationCodeRepository.deleteExpired).toHaveBeenCalled()

    expect(logMock.log).toHaveBeenCalledWith(
      `Deleted ${deletedTokensCount} expired Verification Codes`,
    )
  })
})
