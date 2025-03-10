import { Module } from '@nestjs/common'

// import { ILogsRepositoryContract } from '@shared/domain/contracts'
import { PrismaService } from '@shared/infra/database/services/prisma.service'

// import { LogsRepository } from './infra/schemas/logsRepository'

@Module({
  imports: [],
  providers: [
    { provide: PrismaService.PROVIDER, useClass: PrismaService },
    // { provide: ILogsRepositoryContract.PROVIDER, useClass: LogsRepository },
  ],
  exports: [PrismaService.PROVIDER], //ILogsRepositoryContract.PROVIDER,
})
export class SharedModule {}
