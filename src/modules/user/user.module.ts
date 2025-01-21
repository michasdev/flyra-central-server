import { Module } from '@nestjs/common'
import { UserController } from '@user/presentation/controllers/user.controller'
import { DatabaseModule } from '@database/database.module'
import { CreateUserUseCase } from '@user/application/usecases/createUserUseCase'
import { FindUserUseCase } from '@user/application/usecases/find-user'

@Module({
  controllers: [UserController],
  providers: [CreateUserUseCase, FindUserUseCase],
  imports: [DatabaseModule],
  exports: [FindUserUseCase]
})
export class UserModule {}
