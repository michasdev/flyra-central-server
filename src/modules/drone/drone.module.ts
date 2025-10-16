import { Module } from '@nestjs/common'
import { CqrsModule } from '@nestjs/cqrs'

import { SharedModule } from '@shared/shared.module'

import { ApproveAlertHandler } from '@drone/application/handlers/approve-alert.handler'
import { BroadcastMessageCommandHandler } from '@drone/application/handlers/broadcast-message-command.handler'
import { CachedBroadcastHandler } from '@drone/application/handlers/cached-broadcast-query.handler'
import { FindAlertByIdHandler } from '@drone/application/handlers/find-alert-by-id.handler'
import { FindAlertByTimeHandler } from '@drone/application/handlers/find-alert-by-time.handler'
import { ListAlertsHandler } from '@drone/application/handlers/list-alerts.handler'
import { RejectAlertHandler } from '@drone/application/handlers/reject-alert.handler'
import { UploadAlertImageHandler } from '@drone/application/handlers/upload-alert-image.handler'
import { UploadAlertImageUseCase } from '@drone/application/useCases/upload-alert-image.useCase'
import { CacheService } from '@drone/infra/cache/cache.service'
import { AlertsController } from '@drone/infra/controllers/alerts/alerts.controller'
import { ApproveAlertController } from '@drone/infra/controllers/alerts/approve-alert.controller'
import { GetAlertImageController } from '@drone/infra/controllers/alerts/get-alert-image.controller'
import { RejectAlertController } from '@drone/infra/controllers/alerts/reject-alert.controller'
import { UploadAlertImageController } from '@drone/infra/controllers/alerts/upload-alert-image.controller'
import { RabbitmqConsumer } from '@drone/infra/rabbitmq/rabbitmq.consumer'
import { BroadcastGateway } from '@drone/infra/websockets/broadcast.gateway'

import { AlertRepositoryContract } from './domain/contracts/repositories/alert-repository.contract'
import { AlertMapper } from './infra/database/mappers/alert.mapper'
import { AlertRepository } from './infra/database/repositories/alert.repository'

@Module({
  controllers: [
    RabbitmqConsumer,
    AlertsController,
    ApproveAlertController,
    RejectAlertController,
    UploadAlertImageController,
    GetAlertImageController,
  ],
  imports: [CqrsModule, SharedModule],
  providers: [
    BroadcastGateway,
    BroadcastMessageCommandHandler,
    CachedBroadcastHandler,
    FindAlertByIdHandler,
    FindAlertByTimeHandler,
    ListAlertsHandler,
    ApproveAlertHandler,
    RejectAlertHandler,
    UploadAlertImageHandler,
    {
      provide: CacheService.PROVIDER,
      useClass: CacheService,
    },
    {
      provide: AlertMapper.PROVIDER,
      useClass: AlertMapper,
    },
    {
      provide: AlertRepositoryContract.REPOSITORY_INJECTOR,
      useClass: AlertRepository,
    },
    {
      provide: UploadAlertImageUseCase.PROVIDER,
      useClass: UploadAlertImageUseCase,
    },
    {
      provide: BroadcastGateway.PROVIDER,
      useExisting: BroadcastGateway,
    },
  ],
})
export class DroneModule {}
