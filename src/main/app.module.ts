import { MailerModule } from '@mailer/mailer.module'
import { HttpModule } from '@nestjs/axios'
import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { CqrsModule } from '@nestjs/cqrs'
import { JwtModule } from '@nestjs/jwt'
import { ScheduleModule } from '@nestjs/schedule'
import { TerminusModule } from '@nestjs/terminus'

import { SharedModule } from '@shared/shared.module'

import { AuthModule } from '@auth/auth.module'

import { UserModule } from '@user/user.module'

import { HealthController } from './healthCheck/heathCheck.controller'

@Module({
  imports: [
    ConfigModule.forRoot(),
    ScheduleModule.forRoot(),
    CqrsModule.forRoot(),
    JwtModule,
    TerminusModule,
    HttpModule,
    SharedModule,
    UserModule,
    AuthModule,
    MailerModule,
  ],
  controllers: [HealthController],
  providers: [],
})
export class AppModule {}
