import {
  ILogAggregateRoot,
  LogRootAggregate,
} from '@shared/domain/bases/logRootAggregate'

export type IFilterInterface<T = Record<string, any>> = Partial<T>

export enum IFilterOrdernationType {
  ASC = 1,
  DESC = -1,
}
export type IFilterOrdernation = Record<string, IFilterOrdernationType>

export interface IGenericRepositoryContract<DomainAggregate> {
  upsert: (domainObjet: DomainAggregate) => Promise<void>
  upsertMany: (domainObjet: DomainAggregate[]) => Promise<{
    totalInsert: number
    totalFailure: { code: string; reason: string }[]
  }>
  getLastTimestamp: () => Promise<number>
}

export interface IGenericDAOContract<DAO> {
  getTotal: (timestamp: number) => Promise<number>
  findAll: (timestamp: number, limit: number, offset: number) => Promise<DAO>
}

export interface ILogsRepositoryContract {
  create: (root: LogRootAggregate) => Promise<void>
  update: (root: LogRootAggregate) => Promise<void>
  updateByID: (id: string, data: Partial<ILogAggregateRoot>) => Promise<void>
  finish: (root: LogRootAggregate) => Promise<void>
}

export namespace ILogsRepositoryContract {
  export const PROVIDER = Symbol('ILogsRepositoryContract')
}
