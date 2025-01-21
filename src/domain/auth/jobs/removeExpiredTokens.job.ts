import { Injectable, Logger } from '@nestjs/common'
import { Cron, CronExpression } from '@nestjs/schedule'
import { AuthTokenRepositoryContract } from '@auth/domain/contracts/authTokenRepository.contract';

@Injectable()
export class RemoveExpiredTokensJob {
  constructor(
    private readonly authTokenRepository: AuthTokenRepositoryContract,
    private readonly logger: Logger
  ) {}

  @Cron(CronExpression.EVERY_HOUR)
  async handleCron() {
    const totalDeleted = await this.authTokenRepository.deleteExpiredTokens();
    this.logger.log(`Deleted ${totalDeleted} expired tokens`, RemoveExpiredTokensJob.name);
  }
}
