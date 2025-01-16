import { Module } from '@nestjs/common'
import { UserController } from './user.controller'
import { DatabaseModule } from '@/infra/database/database.module'
import { CreateUserUseCase } from '@/domain/user/usecases/createUserUseCase'
import { FindUserUseCase } from '@/domain/user/usecases/find-user'

@Module({
  controllers: [UserController],
  providers: [CreateUserUseCase, FindUserUseCase],
  imports: [DatabaseModule],
  exports: [FindUserUseCase]
})
export class UserModule {}
