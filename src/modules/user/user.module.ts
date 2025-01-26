import { Module } from '@nestjs/common'
import { UserController } from '@user/presentation/controllers/user.controller'
import { DatabaseModule } from '@database/database.module'
import { CreateUserUseCase } from '@user/application/usecases/createUserUseCase'
import { FindUserUseCase } from '@user/application/usecases/find-user'
import { UserRepositoryContract } from '@user/domain/contracts/userRepository.contract'
import { UserRepository } from '@user/infra/repositories/userRepository'

@Module({
  controllers: [UserController],
  providers: [
    CreateUserUseCase,
    FindUserUseCase,
    {
      provide: UserRepositoryContract,
      useClass: UserRepository
    }
  ],
  imports: [DatabaseModule],
  exports: [FindUserUseCase, UserRepositoryContract]
})
export class UserModule {}
