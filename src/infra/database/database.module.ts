import { Module } from '@nestjs/common'
import { PrismaService } from './prisma/prisma.service'
import { UserRepository } from './prisma/repositories/userRepository'
import { UserRepositoryContract } from '@/domain/user/contracts/userRepository.contract'

@Module({
  providers: [
    PrismaService,
    {
      provide: UserRepositoryContract,
      useClass: UserRepository
    }
  ],
  exports: [UserRepositoryContract]
})
export class DatabaseModule {}
