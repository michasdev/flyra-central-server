import { LogsDB } from '@shared/infra/schemas/runnersLogSchema'

export const LOG_REPOSITORY = Symbol('LogsRepository')
export interface ILogsRepositoryContract {
  create: (log: LogsDB) => Promise<void>
  update: (log: LogsDB) => Promise<void>
  registerError: (
    logIDError: string,
    quantityItemsError: number,
    error: string,
  ) => Promise<void>
}
