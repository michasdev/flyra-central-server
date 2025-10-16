import { Inject } from '@nestjs/common'
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs'

import { FindAlertByIdQuery } from '@drone/application/queries/find-alert-by-id.query'
import { AlertRepositoryContract } from '@drone/domain/contracts/repositories/alert-repository.contract'

@QueryHandler(FindAlertByIdQuery)
export class FindAlertByIdHandler implements IQueryHandler<FindAlertByIdQuery> {
  constructor(
    @Inject(AlertRepositoryContract.REPOSITORY_INJECTOR)
    private readonly alertRepository: AlertRepositoryContract,
  ) {}

  async execute(query: FindAlertByIdQuery) {
    return await this.alertRepository.find({ id: query.id })
  }
}
