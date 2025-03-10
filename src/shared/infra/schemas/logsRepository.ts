// import {
//   ILogAggregateRoot,
//   LogRootAggregate,
// } from '@shared/domain/bases/logRootAggregate'
// import { ILogsRepositoryContract } from '@shared/domain/contracts'

// import { LogsDB } from './runnersLogSchema'

// export class LogsRepository implements ILogsRepositoryContract {
//   public constructor(
//     @InjectModel(LogsDB.name)
//     protected readonly connectionLogs: Model<LogsDB>,
//   ) {}

//   public async create(log: LogRootAggregate): Promise<void> {
//     await new this.connectionLogs({
//       runner: log.runner,
//       errorMessages: log.errorMessages,
//       failed: log.failed,
//       totalTime: log.totalTime,
//       id: log.id,
//       startTime: log.publishDataMessage(),
//       successful: log.successful,
//       totalData: log.totalData,
//       onMachine: log.onMachine,
//     }).save()
//     return void null
//   }

//   public async updateByID(
//     id: string,
//     data: Partial<ILogAggregateRoot>,
//   ): Promise<void> {
//     await this.connectionLogs.updateOne({ id }, data)
//   }

//   public async update(log: LogRootAggregate): Promise<void> {
//     await this.connectionLogs.updateOne(
//       {
//         id: log.id,
//         runner: log.runner,
//       },
//       {
//         runner: log.runner,
//         totalTime: log.totalTime,
//         errorMessages: log.errorMessages,
//         failed: log.failed,
//         id: log.id,
//         successful: log.successful,
//         totalData: log.totalData,
//       },
//     )
//   }

//   public async finish(log: LogRootAggregate): Promise<void> {
//     await this.connectionLogs.updateOne(
//       { id: log.id, runner: log.runner },
//       {
//         totalTime: log.totalTime,
//         endTime: log.publishDataMessage(),
//       },
//     )
//     return void null
//   }
// }
