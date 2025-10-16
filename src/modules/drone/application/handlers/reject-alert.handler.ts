import { Inject } from '@nestjs/common'
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs'

import { RejectAlertCommand } from '@drone/application/commands/reject-alert.command'
import { AlertRepositoryContract } from '@drone/domain/contracts/repositories/alert-repository.contract'

@CommandHandler(RejectAlertCommand)
export class RejectAlertHandler implements ICommandHandler<RejectAlertCommand> {
  constructor(
    @Inject(AlertRepositoryContract.REPOSITORY_INJECTOR)
    private readonly alertRepository: AlertRepositoryContract,
  ) {}

  async execute(command: RejectAlertCommand) {
    const alert = await this.alertRepository.find({ id: command.alertId })

    if (!alert) {
      throw new Error('Alerta não encontrado')
    }

    // Criar nova instância do alerta com status rejeitado
    const updatedAlert = new (alert.constructor as any)({
      ...alert.getPropsCopy(),
      approved: false,
      approvedBy: command.approvedBy,
      updatedAt: new Date(),
    })

    await this.alertRepository.upsert(updatedAlert)

    return updatedAlert
  }
}
