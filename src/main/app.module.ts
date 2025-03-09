import { HttpModule } from '@nestjs/axios'
import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { ScheduleModule } from '@nestjs/schedule'
import { TerminusModule } from '@nestjs/terminus'

import { HealthController } from './healthCheck/heathCheck.controller'

@Module({
  imports: [
    ConfigModule.forRoot(),
    ScheduleModule.forRoot(),
    TerminusModule,
    HttpModule,
  ],
  controllers: [HealthController],
  providers: [],
})
export class AppModule {}
