import { Controller, Inject } from '@nestjs/common'
import { CommandBus } from '@nestjs/cqrs'
import { EventPattern, Payload } from '@nestjs/microservices'
import { randomUUID } from 'crypto'

import { BroadcastMessageCommand } from '@drone/application/commands/broadcast-message.command'
import {
  BroadcastMessageEntity,
  TBroadcastMessageEntityProps,
} from '@drone/domain/entities/broadcast-message.entity'

@Controller()
export class RabbitmqConsumer {
  constructor(
    @Inject('COMMAND_BUS')
    private readonly commandBus: CommandBus<BroadcastMessageCommand>,
  ) {}

  @EventPattern('data_queue')
  async handleMessage(@Payload() payload: TBroadcastMessageEntityProps) {
    if (!payload?.topic) return
    const message = new BroadcastMessageEntity({
      id: randomUUID(),
      createdAt: payload.createdAt || new Date(),
      data: payload.data,
      droneId: payload.droneId,
      topic: payload.topic,
      updatedAt: payload.updatedAt || new Date(),
    })
    await this.commandBus.execute(new BroadcastMessageCommand(message))
  }
}
