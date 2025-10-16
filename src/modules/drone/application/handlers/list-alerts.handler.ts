import { Inject } from '@nestjs/common'
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs'

import { ListAlertsQuery } from '@drone/application/queries/list-alerts.query'
import { AlertRepositoryContract } from '@drone/domain/contracts/repositories/alert-repository.contract'

@QueryHandler(ListAlertsQuery)
export class ListAlertsHandler implements IQueryHandler<ListAlertsQuery> {
  constructor(
    @Inject(AlertRepositoryContract.REPOSITORY_INJECTOR)
    private readonly alertRepository: AlertRepositoryContract,
  ) {}

  async execute(query: ListAlertsQuery) {
    return await this.alertRepository.findAll({}, query.limit)
  }
}
