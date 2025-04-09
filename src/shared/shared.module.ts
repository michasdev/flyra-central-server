import { Module } from '@nestjs/common'
import { CommandBus, EventBus, QueryBus } from '@nestjs/cqrs'

// import { ILogsRepositoryContract } from '@shared/domain/contracts'
import { PrismaService } from '@shared/infra/database/services/prisma.service'
import { LogService } from '@shared/infra/utils/logger'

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
    {
      provide: 'EVENT_BUS',
      useExisting: EventBus,
    },
    {
      provide: 'COMMAND_BUS',
      useExisting: CommandBus,
    },
    {
      provide: 'QUERY_BUS',
      useExisting: QueryBus,
    },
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
    {
      provide: 'EVENT_BUS',
      useExisting: EventBus,
    },
    {
      provide: 'COMMAND_BUS',
      useExisting: CommandBus,
    },
    {
      provide: 'QUERY_BUS',
      useExisting: QueryBus,
    },
  ],
})
export class SharedModule {}
