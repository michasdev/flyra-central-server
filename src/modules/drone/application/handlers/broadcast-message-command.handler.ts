import { Inject } from '@nestjs/common'
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs'

import { BroadcastMessageCommand } from '@drone/application/commands/broadcast-message.command'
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
  ) {}

  async execute(cmd: BroadcastMessageCommand) {
    this.gateway.broadcast(cmd.message) //retorna um bool para caso tenha ou nao enviado
    this.cacheService.cacheMessage(cmd.message.topic, cmd.message)
  }
}
