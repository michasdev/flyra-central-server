import { Module } from '@nestjs/common'
import { CqrsModule } from '@nestjs/cqrs'

import { SharedModule } from '@shared/shared.module'

import { BroadcastMessageCommandHandler } from '@drone/application/handlers/broadcast-message-command.handler'
import { CachedBroadcastHandler } from '@drone/application/handlers/cached-broadcast-query.handler'
import { CacheService } from '@drone/infra/cache/cache.service'
import { RabbitmqConsumer } from '@drone/infra/rabbitmq/rabbitmq.consumer'
import { BroadcastGateway } from '@drone/infra/websockets/broadcast.gateway'

@Module({
  controllers: [RabbitmqConsumer],
  imports: [CqrsModule, SharedModule],
  providers: [
    BroadcastGateway,
    BroadcastMessageCommandHandler,
    CachedBroadcastHandler,
    {
      provide: CacheService.PROVIDER,
      useClass: CacheService,
    },
    {
      provide: BroadcastGateway.PROVIDER,
      useExisting: BroadcastGateway,
    },
  ],
})
export class DroneModule {}
