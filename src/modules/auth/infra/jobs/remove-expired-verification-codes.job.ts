import { Inject, Injectable } from '@nestjs/common'
import { Cron, CronExpression } from '@nestjs/schedule'

import { LogService } from '@shared/infra/utils/logger'

import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'

@Injectable()
export class RemoveExpiredVerificationCodesJob {
  constructor(
    @Inject(VerificationCodeRepositoryContract.REPOSITORY_INJECTOR)
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract,
    @Inject('LOG_SERVICE')
    private readonly logger: LogService,
  ) {}

  @Cron(CronExpression.EVERY_30_MINUTES)
  async handleCron() {
    const { totalDeleted } =
      await this.verificationCodeRepository.deleteExpired()
    this.logger.log(`Deleted ${totalDeleted} expired Verification Codes`)
  }
}
