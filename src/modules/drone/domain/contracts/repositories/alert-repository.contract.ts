import { Prisma } from '@prisma/client'

import {
  IFilterInterface,
  IGenericRepositoryContract,
} from '@shared/domain/contracts/gateway/IGenericRepository.contract'

import { AlertEntity } from '@drone/domain/entities/alert.entity'

export abstract class AlertRepositoryContract
  implements IGenericRepositoryContract<AlertEntity>
{
  abstract find(
    filter: AlertRepositoryContract.TAlertFilter,
  ): Promise<AlertEntity | null>

  abstract findAll(
    filter?: AlertRepositoryContract.TAlertFilter,
    limit?: number,
  ): Promise<AlertEntity[]>

  abstract upsertMany(domainObject: AlertEntity[]): Promise<{
    totalInsert: number
    totalFailure: { code: string; reason: string }[]
  }>

  abstract upsert(user: AlertEntity): Promise<void>
}

export namespace AlertRepositoryContract {
  export const REPOSITORY_INJECTOR = Symbol('AlertRepositoryContract')
  export type TAlertFilter = IFilterInterface<Prisma.AlertWhereInput>
  export type TDOAlertRepository = {
    users: IGenericRepositoryContract<AlertEntity>
  }
}
