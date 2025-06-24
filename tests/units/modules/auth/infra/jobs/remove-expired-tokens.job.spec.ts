import { Test } from '@nestjs/testing'

import { LogService } from '@shared/infra/utils/logger'

import { AuthTokenRepositoryContract } from '@auth/domain/contracts/auth-token-repository.contract'
import { RemoveExpiredTokensJob } from '@auth/infra/jobs/remove-expired-tokens.job'

describe('RemoveExpiredTokensJob', () => {
  let job: RemoveExpiredTokensJob
  let authTokenRepository: jest.Mocked<AuthTokenRepositoryContract>
  let logMock: LogService
  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        RemoveExpiredTokensJob,
        {
          provide: AuthTokenRepositoryContract.REPOSITORY_INJECTOR,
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

    job = moduleRef.get(RemoveExpiredTokensJob)
    authTokenRepository = moduleRef.get(
      AuthTokenRepositoryContract.REPOSITORY_INJECTOR,
    )
    logMock = moduleRef.get('LOG_SERVICE')
  })

  it('should delete expired tokens and log the result', async () => {
    const deletedTokensCount = 5
    authTokenRepository.deleteExpired.mockResolvedValue({
      totalDeleted: deletedTokensCount,
    })

    await job.handleCron()
    expect(authTokenRepository.deleteExpired).toHaveBeenCalled()
    expect(authTokenRepository.deleteExpired).toHaveBeenCalledTimes(1)

    expect(logMock.log).toHaveBeenCalledWith(
      `Deleted ${deletedTokensCount} expired tokens`,
    )
  })

  it('should handle case where no tokens are deleted', async () => {
    const deletedTokensCount = 0
    authTokenRepository.deleteExpired.mockResolvedValue({
      totalDeleted: deletedTokensCount,
    })

    await job.handleCron()
    expect(authTokenRepository.deleteExpired).toHaveBeenCalled()

    expect(logMock.log).toHaveBeenCalledWith(
      `Deleted ${deletedTokensCount} expired tokens`,
    )
  })
})
