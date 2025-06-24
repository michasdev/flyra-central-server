import { Inject } from '@nestjs/common'

import { PrismaService } from '@shared/infra/database/services/prisma.service'

import { AuthTokenRepositoryContract } from '@auth/domain/contracts/auth-token-repository.contract'
import { AuthTokenEntity } from '@auth/domain/entities/auth-token.entity'
import { AuthTokenMapper } from '@auth/infra/database/mappers/auth-token.mapper'

export class AuthTokenRepository implements AuthTokenRepositoryContract {
  constructor(
    @Inject(AuthTokenMapper.PROVIDER)
    private readonly authTokenMapper: AuthTokenMapper,
    @Inject(PrismaService.PROVIDER)
    private readonly prisma: PrismaService,
  ) {}

  public async find(
    filter: AuthTokenRepositoryContract.TAuthTokenFilter,
  ): Promise<AuthTokenEntity | null> {
    const authToken = await this.prisma.authToken.findFirst({
      where: filter,
    })
    if (!authToken) return null
    return this.authTokenMapper.toDomain(authToken)
  }

  public async findAll(
    filter?: AuthTokenRepositoryContract.TAuthTokenFilter,
    limit: number = 10,
  ): Promise<AuthTokenEntity[]> {
    const authToken = await this.prisma.authToken.findMany({
      where: filter || {}, // Se não passar um filtro, busca todos os itens
      take: limit,
    })
    return authToken.map((authToken) =>
      this.authTokenMapper.toDomain(authToken),
    )
  }

  public async upsertMany(domainObject: AuthTokenEntity[]): Promise<{
    totalInsert: number
    totalFailure: { code: string; reason: string }[]
  }> {
    const totalInsert = 0
    const totalFailure: { code: string; reason: string }[] = []

    for (const authToken of domainObject) {
      try {
        await this.prisma.authToken.upsert({
          where: { id: authToken.id },
          update: {
            token: authToken.token,
            expiresAt: authToken.expiresAt,
            issuedAt: authToken.issuedAt,
            isRevoked: authToken.isRevoked,
          },
          create: {
            token: authToken.token,
            createdAt: authToken.createdAt,
            expiresAt: authToken.expiresAt,
            issuedAt: authToken.issuedAt,
            isRevoked: authToken.isRevoked,
            id: authToken.id,
            userId: authToken.userId,
          },
        })
      } catch (error: { code: string; message: string } | any) {
        totalFailure.push({
          code: error.code || 'UNKNOWN',
          reason: error.message || 'Erro ao inserir/atualizar o registro',
        })
      }
    }

    return {
      totalInsert: totalInsert,
      totalFailure: totalFailure,
    }
  }

  public async upsert(authToken: AuthTokenEntity): Promise<void> {
    await this.prisma.authToken.upsert({
      where: { id: authToken.id },
      update: {
        token: authToken.token,
        expiresAt: authToken.expiresAt,
        issuedAt: authToken.issuedAt,
        isRevoked: authToken.isRevoked,
      },
      create: {
        token: authToken.token,
        createdAt: authToken.createdAt,
        expiresAt: authToken.expiresAt,
        issuedAt: authToken.issuedAt,
        isRevoked: authToken.isRevoked,
        id: authToken.id,
        userId: authToken.userId,
      },
    })
  }

  public async findByToken(token: string): Promise<AuthTokenEntity | null> {
    const authToken = await this.prisma.authToken.findFirst({
      where: { token },
    })
    if (!authToken) return null
    return this.authTokenMapper.toDomain(authToken)
  }

  public async findById(id: string): Promise<AuthTokenEntity | null> {
    const authToken = await this.prisma.authToken.findFirst({
      where: { id },
    })
    if (!authToken) return null
    return this.authTokenMapper.toDomain(authToken)
  }

  public async findByUserId(userId: string): Promise<AuthTokenEntity | null> {
    const authToken = await this.prisma.authToken.findFirst({
      where: { userId },
    })
    if (!authToken) return null
    return this.authTokenMapper.toDomain(authToken)
  }

  public async deleteExpired(): Promise<{ totalDeleted: number }> {
    const deletedTokens = await this.prisma.authToken.deleteMany({
      where: {
        OR: [
          {
            expiresAt: {
              lt: new Date(),
            },
          },
        ],
      },
    })

    return { totalDeleted: deletedTokens.count }
  }
}
