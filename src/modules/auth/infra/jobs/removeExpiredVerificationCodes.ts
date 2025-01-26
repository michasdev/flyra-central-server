import { Injectable, Logger } from '@nestjs/common'
import { Cron, CronExpression } from '@nestjs/schedule'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verificationCodeRepository.contract'

@Injectable()
export class RemoveExpiredVerificationCodesJob {
  constructor(
    private readonly verificationCodeRepository: VerificationCodeRepositoryContract,
    private readonly logger: Logger
  ) {}

  @Cron(CronExpression.EVERY_5_MINUTES)
  async handleCron() {
    const totalDeleted = await this.verificationCodeRepository.deleteExpired();
    this.logger.log(`Deleted ${totalDeleted} expired codes`, RemoveExpiredVerificationCodesJob.name);
  }
}
