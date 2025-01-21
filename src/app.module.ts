import { Module } from '@nestjs/common'
import { DatabaseModule } from './infra/database/database.module'
import { UserModule } from './infra/http/modules/user/user.module'
import { APP_GUARD } from '@nestjs/core'
import { JwtAuthGuard } from './infra/http/guards/jwtAuth.guard'
import { AuthModule } from './infra/http/modules/auth/auth.module'
import { ScheduleModule } from '@nestjs/schedule'
import { MailerModule } from '@nestjs-modules/mailer'
import { ENVIRONMENT } from './config/environment'

@Module({
  imports: [
    ScheduleModule.forRoot(),
    UserModule,
    DatabaseModule,
    AuthModule,
    MailerModule.forRoot({
      transport: {
        host: ENVIRONMENT.EMAIL.HOST,
        port: ENVIRONMENT.EMAIL.PORT,
        secure: true,
        auth: {
          user: ENVIRONMENT.EMAIL.USERNAME,
          pass: ENVIRONMENT.EMAIL.PASSWORD
        }
      },
      defaults: {
        from: '"Flyra - Não Responda" <noreply@flyra.tech>' // E-mail que aparecerá no "De"
      }
    })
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
