import { Module } from '@nestjs/common'

// import { ILogsRepositoryContract } from '@shared/domain/contracts'
import { PrismaService } from '@shared/infra/database/services/prisma.service'
import { LogService } from '@shared/infra/utils/logger'

// import { LogsRepository } from './infra/schemas/logsRepository'

@Module({
  imports: [],
  providers: [
    { provide: PrismaService.PROVIDER, useClass: PrismaService },
    {
      provide: 'LOG_SERVICE',
      useFactory: () => {
        const Logger = LogService.register('Logger')
        return Logger
      },
    },
    // { provide: ILogsRepositoryContract.PROVIDER, useClass: LogsRepository },
  ],
  exports: [
    PrismaService.PROVIDER,
    {
      provide: 'LOG_SERVICE',
      useFactory: () => {
        const Logger = LogService.register('Logger')
        return Logger
      },
    },
  ], //ILogsRepositoryContract.PROVIDER,
})
export class SharedModule {}
