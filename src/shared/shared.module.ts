import { Module } from '@nestjs/common'

import { ILogsRepositoryContract } from '@shared/domain/contracts'

import { LogsRepository } from './infra/schemas/logsRepository'

@Module({
  imports: [],
  providers: [
    { provide: ILogsRepositoryContract.PROVIDER, useClass: LogsRepository }
  ],
  exports: [
    ILogsRepositoryContract.PROVIDER
  ]
})
export class SharedModule {}
