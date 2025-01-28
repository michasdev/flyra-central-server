import { Test, TestingModule } from '@nestjs/testing'
import { Logger } from '@nestjs/common'
import { RemoveExpiredTokensJob } from '@auth/infra/jobs/removeExpiredTokens.job'
import { AuthTokenRepositoryContract } from '@auth/domain/contracts/authTokenRepository.contract'

describe('RemoveExpiredTokensJob', () => {
  let removeExpiredTokensJob: RemoveExpiredTokensJob
  let authTokenRepositoryMock: jest.Mocked<AuthTokenRepositoryContract>
  let loggerMock: Logger
                
  beforeEach(async () => {
    authTokenRepositoryMock = {
        deleteExpiredTokens: jest.fn()
    } as unknown as jest.Mocked<AuthTokenRepositoryContract>

    loggerMock = {
      log: jest.fn()
    } as any

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RemoveExpiredTokensJob,
        {
          provide: AuthTokenRepositoryContract,
          useValue: authTokenRepositoryMock
        },
        { provide: Logger, useValue: loggerMock }
      ]
    }).compile()

    removeExpiredTokensJob = module.get<RemoveExpiredTokensJob>(
      RemoveExpiredTokensJob
    )
  })

  it('should delete expired tokens and log the result', async () => {
    const deletedTokensCount = 5
    authTokenRepositoryMock.deleteExpiredTokens.mockResolvedValue(
      deletedTokensCount
    )

    await removeExpiredTokensJob.handleCron()

    expect(authTokenRepositoryMock.deleteExpiredTokens).toHaveBeenCalled()

    expect(loggerMock.log).toHaveBeenCalledWith(
      `Deleted ${deletedTokensCount} expired tokens`,
      RemoveExpiredTokensJob.name
    )
  })

  it('should handle case where no tokens are deleted', async () => {
    const deletedTokensCount = 0
    authTokenRepositoryMock.deleteExpiredTokens.mockResolvedValue(
      deletedTokensCount
    )

    await removeExpiredTokensJob.handleCron()

    expect(authTokenRepositoryMock.deleteExpiredTokens).toHaveBeenCalled()

    expect(loggerMock.log).toHaveBeenCalledWith(
      `Deleted ${deletedTokensCount} expired tokens`,
      RemoveExpiredTokensJob.name
    )
  })
})
