import { Module } from '@nestjs/common'
import { DatabaseModule } from '@database/database.module'
import { UserModule } from '@user/user.module'
import { APP_GUARD } from '@nestjs/core'
import { JwtAuthGuard } from '@auth/presentation/guards/jwtAuth.guard'
import { AuthModule } from '@auth/auth.module'
import { ScheduleModule } from '@nestjs/schedule'
import { MailerModule } from '@mailer/mailer.module'

@Module({
  imports: [
    ScheduleModule.forRoot(),
    UserModule,
    DatabaseModule,
    AuthModule,
    MailerModule
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard
    }
  ]
})
export class AppModule {}
