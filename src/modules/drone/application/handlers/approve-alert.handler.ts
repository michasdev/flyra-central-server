import { Inject } from '@nestjs/common'
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs'

import { ApproveAlertCommand } from '@drone/application/commands/approve-alert.command'
import { AlertRepositoryContract } from '@drone/domain/contracts/repositories/alert-repository.contract'

@CommandHandler(ApproveAlertCommand)
export class ApproveAlertHandler
  implements ICommandHandler<ApproveAlertCommand>
{
  constructor(
    @Inject(AlertRepositoryContract.REPOSITORY_INJECTOR)
    private readonly alertRepository: AlertRepositoryContract,
  ) {}

  async execute(command: ApproveAlertCommand) {
    const alert = await this.alertRepository.find({ id: command.alertId })

    if (!alert) {
      throw new Error('Alerta não encontrado')
    }

    // Criar nova instância do alerta com status aprovado
    const updatedAlert = new (alert.constructor as any)({
      ...alert.getPropsCopy(),
      approved: true,
      approvedBy: command.approvedBy,
      updatedAt: new Date(),
    })

    await this.alertRepository.upsert(updatedAlert)

    return updatedAlert
  }
}
