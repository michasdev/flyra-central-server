import { Module } from '@nestjs/common'
import { DatabaseModule } from './infra/database/database.module'
import { UserModule } from './infra/http/modules/user/user.module'
import { APP_GUARD } from '@nestjs/core'
import { JwtAuthGuard } from './infra/http/guards/jwtAuth.guard'
import { AuthModule } from './infra/http/modules/auth/auth.module'
import { ScheduleModule } from '@nestjs/schedule'

@Module({
  imports: [ScheduleModule.forRoot(), UserModule, DatabaseModule, AuthModule],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard
    }
  ]
})
export class AppModule {}
