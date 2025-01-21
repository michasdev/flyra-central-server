import { Module } from '@nestjs/common'
import { PrismaService } from '@database/infra/prisma.service'
import { UserRepository } from '@user/infra/repositories/userRepository'
import { UserRepositoryContract } from '@user/domain/contracts/userRepository.contract'
import { AuthTokenRepositoryContract } from '@auth/domain/contracts/authTokenRepository.contract'
import { AuthTokenRepository } from '@auth/infra/repositories/authTokenRepository'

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
