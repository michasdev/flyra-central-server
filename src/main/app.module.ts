import { HttpModule } from '@nestjs/axios'
import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { CqrsModule, EventBus } from '@nestjs/cqrs'
import { ScheduleModule } from '@nestjs/schedule'
import { TerminusModule } from '@nestjs/terminus'

import { SharedModule } from '@shared/shared.module'

import { UserModule } from '@user/user.module'

import { HealthController } from './healthCheck/heathCheck.controller'

@Module({
  imports: [
    ConfigModule.forRoot(),
    ScheduleModule.forRoot(),
    CqrsModule.forRoot(),
    TerminusModule,
    HttpModule,
    SharedModule,
    UserModule,
  ],
  controllers: [HealthController],
  providers: [
    {
      provide: 'EVENT_BUS',
      useClass: EventBus,
    },
  ],
})
export class AppModule {}
