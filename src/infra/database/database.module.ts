import { Module } from '@nestjs/common'
import { PrismaService } from './prisma/prisma.service'
import { UserRepository } from './prisma/repositories/userRepository'
import { UserRepositoryContract } from '@/domain/user/contracts/userRepository.contract'
import { AuthTokenRepositoryContract } from '@/domain/auth/contracts/authTokenRepository.contract'
import { AuthTokenRepository } from './prisma/repositories/authTokenRepository'

@Module({
  providers: [
    PrismaService,
    {
      provide: UserRepositoryContract,
      useClass: UserRepository
    },
    {
      provide: AuthTokenRepositoryContract,
      useClass: AuthTokenRepository
    }
  ],
  exports: [UserRepositoryContract, AuthTokenRepositoryContract]
})
export class DatabaseModule {}
