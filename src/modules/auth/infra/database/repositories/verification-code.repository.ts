import { Inject } from '@nestjs/common'

import { PrismaService } from '@shared/infra/database/services/prisma.service'

import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verification-code-repository.contract'
import { VerificationCodeEntity } from '@auth/domain/entities/verification-code.entity'
import { EVerificationCodeType } from '@auth/domain/enums/verification-code-type.enum'
import { VerificationCodeMapper } from '@auth/infra/database/mappers/verification-code.mapper'

export class VerificationCodeRepository
  implements VerificationCodeRepositoryContract
{
  constructor(
    @Inject(VerificationCodeMapper.PROVIDER)
    private readonly verificationCodeMapper: VerificationCodeMapper,
    @Inject(PrismaService.PROVIDER)
    private readonly prisma: PrismaService,
  ) {}

  public async find(
    filter: VerificationCodeRepositoryContract.TVerificationCodeFilter,
  ): Promise<VerificationCodeEntity | null> {
    const verificationCode = await this.prisma.verificationCodes.findFirst({
      where: filter,
    })
    if (!verificationCode) return null
    return this.verificationCodeMapper.toDomain(verificationCode)
  }

  public async findAll(
    filter?: VerificationCodeRepositoryContract.TVerificationCodeFilter,
    limit: number = 10,
  ): Promise<VerificationCodeEntity[]> {
    const verificationCodes = await this.prisma.verificationCodes.findMany({
      where: filter || {}, // Se não passar um filtro, busca todos os itens
      take: limit,
    })
    return verificationCodes.map((verificationCode) =>
      this.verificationCodeMapper.toDomain(verificationCode),
    )
  }

  public async upsertMany(domainObject: VerificationCodeEntity[]): Promise<{
    totalInsert: number
    totalFailure: { code: string; reason: string }[]
  }> {
    const totalInsert = 0
    const totalFailure: { code: string; reason: string }[] = []

    for (const verificationCode of domainObject) {
      try {
        await this.prisma.verificationCodes.upsert({
          where: { id: verificationCode.id },
          update: {
            code: verificationCode.code,
            expiresAt: verificationCode.expiresAt,
            type: verificationCode.type,
            used: verificationCode.used,
            userId: verificationCode.userId,
          },
          create: {
            code: verificationCode.code,
            createdAt: verificationCode.createdAt,
            expiresAt: verificationCode.expiresAt,
            type: verificationCode.type,
            id: verificationCode.id,
            used: verificationCode.used,
            userId: verificationCode.userId,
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

  public async upsert(verificationCode: VerificationCodeEntity): Promise<void> {
    await this.prisma.verificationCodes.upsert({
      where: { id: verificationCode.id },
      update: {
        code: verificationCode.code,
        expiresAt: verificationCode.expiresAt,
        type: verificationCode.type,
        used: verificationCode.used,
        userId: verificationCode.userId,
      },
      create: {
        code: verificationCode.code,
        createdAt: verificationCode.createdAt,
        expiresAt: verificationCode.expiresAt,
        type: verificationCode.type,
        id: verificationCode.id,
        used: verificationCode.used,
        userId: verificationCode.userId,
      },
    })
  }

  public async findByCode(
    code: string,
    type: EVerificationCodeType,
    userId?: string,
  ): Promise<VerificationCodeEntity | null> {
    const verificationCode = await this.prisma.verificationCodes.findFirst({
      where: { code, type, userId },
    })
    if (!verificationCode) return null
    return this.verificationCodeMapper.toDomain(verificationCode)
  }

  public async findByUserId(
    userId: string,
    type: EVerificationCodeType,
  ): Promise<VerificationCodeEntity | null> {
    const verificationCode = await this.prisma.verificationCodes.findFirst({
      where: { userId, type },
    })
    if (!verificationCode) return null
    return this.verificationCodeMapper.toDomain(verificationCode)
  }

  public async findByNotExpired(
    userId: string,
    type: EVerificationCodeType,
  ): Promise<VerificationCodeEntity | null> {
    const verificationCode = await this.prisma.verificationCodes.findFirst({
      where: {
        userId,
        expiresAt: {
          gt: new Date(),
        },
        used: false,
        type,
      },
    })

    if (!verificationCode) return null
    return this.verificationCodeMapper.toDomain(verificationCode)
  }

  public async deleteExpired(): Promise<{ totalDeleted: number }> {
    const deletedTokens = await this.prisma.verificationCodes.deleteMany({
      where: {
        OR: [
          {
            expiresAt: {
              lt: new Date(),
            },
          },
          {
            used: true,
          },
        ],
      },
    })

    return { totalDeleted: deletedTokens.count }
  }
}
