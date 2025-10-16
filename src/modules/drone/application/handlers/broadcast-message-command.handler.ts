import { Inject } from '@nestjs/common'
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs'

import { BroadcastMessageCommand } from '@drone/application/commands/broadcast-message.command'
import { AlertRepositoryContract } from '@drone/domain/contracts/repositories/alert-repository.contract'
import { AlertEntity } from '@drone/domain/entities/alert.entity'
import { AlertTopicValueObject } from '@drone/domain/value-objects/alert-topic.value-object'
import { CacheService } from '@drone/infra/cache/cache.service'
import { BroadcastGateway } from '@drone/infra/websockets/broadcast.gateway'

@CommandHandler(BroadcastMessageCommand)
export class BroadcastMessageCommandHandler
  implements ICommandHandler<BroadcastMessageCommand>
{
  constructor(
    @Inject(CacheService.PROVIDER)
    private readonly cacheService: CacheService,
    @Inject(BroadcastGateway.PROVIDER)
    private readonly gateway: BroadcastGateway,
    @Inject(AlertRepositoryContract.REPOSITORY_INJECTOR)
    private readonly alertRepository: AlertRepositoryContract,
  ) {}

  async execute(cmd: BroadcastMessageCommand) {
    // Broadcast da mensagem via WebSocket
    this.gateway.broadcast(cmd.message)

    // Cache da mensagem
    this.cacheService.cacheMessage(cmd.message.topic, cmd.message)

    // Se o tópico for 'alert', salvar automaticamente no banco de dados
    if (cmd.message.topic === 'alert') {
      await this.saveAlertToDatabase(cmd.message)
    }
  }

  private async saveAlertToDatabase(message: any) {
    try {
      // Verificar se os dados são do tipo AlertTopicValueObject
      if (
        message.data &&
        typeof message.data === 'object' &&
        'type' in message.data &&
        'time' in message.data
      ) {
        const alertData = message.data as AlertTopicValueObject['props']

        // Criar nova entidade Alert
        const alertEntity = new AlertEntity({
          id: message.id,
          type: alertData.type,
          time: alertData.time,
          approved: false, // Por padrão, alertas não são aprovados
          approvedBy: undefined,
          createdAt: message.createdAt,
          updatedAt: message.updatedAt,
        })

        // Salvar no banco de dados
        await this.alertRepository.upsert(alertEntity)
      }
    } catch (error) {
      console.error('Erro ao salvar alerta no banco de dados:', error)
    }
  }
}
