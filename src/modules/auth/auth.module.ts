import { Module } from '@nestjs/common'

import { SharedModule } from '@shared/shared.module'

import { AuthTokenRepositoryContract } from '@auth/domain/contracts/auth-token-repository.contract'
import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import { AuthTokenMapper } from '@auth/infra/database/mappers/auth-token.mapper'
import { VerificationCodeMapper } from '@auth/infra/database/mappers/verification-code.mapper'
import { AuthTokenRepository } from '@auth/infra/database/repositories/auth-token.repository'
import { VerificationCodeRepository } from '@auth/infra/database/repositories/verification-code.repository'

const databaseProviders = [
  {
    provide: AuthTokenMapper.PROVIDER,
    useClass: AuthTokenMapper,
  },
  {
    provide: AuthTokenRepositoryContract.REPOSITORY_INJECTOR,
    useClass: AuthTokenRepository,
  },
  {
    provide: VerificationCodeMapper.PROVIDER,
    useClass: VerificationCodeMapper,
  },
  {
    provide: VerificationCodeRepositoryContract.REPOSITORY_INJECTOR,
    useClass: VerificationCodeRepository,
  },
]

@Module({
  imports: [SharedModule],
  controllers: [],
  providers: [...databaseProviders],
})
export class AuthModule {}
