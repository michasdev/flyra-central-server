import { Inject } from '@nestjs/common'
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs'

import { FindAlertByTimeQuery } from '@drone/application/queries/find-alert-by-time.query'
import { AlertRepositoryContract } from '@drone/domain/contracts/repositories/alert-repository.contract'

@QueryHandler(FindAlertByTimeQuery)
export class FindAlertByTimeHandler
  implements IQueryHandler<FindAlertByTimeQuery>
{
  constructor(
    @Inject(AlertRepositoryContract.REPOSITORY_INJECTOR)
    private readonly alertRepository: AlertRepositoryContract,
  ) {}

  async execute(query: FindAlertByTimeQuery) {
    // Buscar alerta pelo tempo (com tolerância de alguns segundos)
    const toleranceMs = 5000 // 5 segundos de tolerância
    const startTime = new Date(query.time.getTime() - toleranceMs)
    const endTime = new Date(query.time.getTime() + toleranceMs)

    return await this.alertRepository.find({
      time: {
        gte: startTime,
        lte: endTime,
      },
    })
  }
}
