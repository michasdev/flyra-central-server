import { Inject, Injectable } from '@nestjs/common'
import { Cron, CronExpression } from '@nestjs/schedule'

import { LogService } from '@shared/infra/utils/logger'

import { AuthTokenRepositoryContract } from '@auth/domain/contracts/auth-token-repository.contract'

@Injectable()
export class RemoveExpiredTokensJob {
  constructor(
    @Inject(AuthTokenRepositoryContract.REPOSITORY_INJECTOR)
    private readonly authTokenRepository: AuthTokenRepositoryContract,
    @Inject('LOG_SERVICE')
    private readonly logger: LogService,
  ) {}

  @Cron(CronExpression.EVERY_30_MINUTES)
  async handleCron() {
    const { totalDeleted } = await this.authTokenRepository.deleteExpired()
    this.logger.log(`Deleted ${totalDeleted} expired tokens`)
  }
}
