import { Command } from '@nestjs/cqrs'

import { BroadcastMessageEntity } from '@drone/domain/entities/broadcast-message.entity'

export class BroadcastMessageCommand extends Command<void> {
  constructor(public readonly message: BroadcastMessageEntity) {
    super()
  }
}
