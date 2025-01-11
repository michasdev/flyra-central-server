import { Module } from '@nestjs/common'
import { UserController } from './user.controller'
import { DatabaseModule } from '@/infra/database/database.module'
import { CreateUserUseCase } from '@/domain/user/usecases/createUser/createUserUseCase'

@Module({
  controllers: [UserController],
  providers: [CreateUserUseCase],
  imports: [DatabaseModule]
})
export class UserModule {}
