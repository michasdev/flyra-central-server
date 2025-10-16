import { Inject } from '@nestjs/common'

import { PrismaService } from '@shared/infra/database/services/prisma.service'

import { AlertRepositoryContract } from '@drone/domain/contracts/repositories/alert-repository.contract'
import { AlertEntity } from '@drone/domain/entities/alert.entity'
import { AlertMapper } from '@drone/infra/database/mappers/alert.mapper'

export class AlertRepository implements AlertRepositoryContract {
  constructor(
    @Inject(AlertMapper.PROVIDER)
    private readonly alertMapper: AlertMapper,
    @Inject(PrismaService.PROVIDER)
    private readonly prisma: PrismaService,
  ) {}

  public async find(
    filter: AlertRepositoryContract.TAlertFilter,
  ): Promise<AlertEntity | null> {
    const alert = await this.prisma.alert.findFirst({
      where: filter,
    })
    if (!alert) return null
    return this.alertMapper.toDomain(alert)
  }

  public async findAll(
    filter?: AlertRepositoryContract.TAlertFilter,
    limit: number = 10,
  ): Promise<AlertEntity[]> {
    const alerts = await this.prisma.alert.findMany({
      where: filter || {}, // Se não passar um filtro, busca todos os alertas
      take: limit,
      orderBy: {
        createdAt: 'desc', // Ordena pelos alertas mais recentes primeiro
      },
    })
    return alerts.map((alert) => this.alertMapper.toDomain(alert))
  }

  public async upsertMany(domainObject: AlertEntity[]): Promise<{
    totalInsert: number
    totalFailure: { code: string; reason: string }[]
  }> {
    const totalInsert = 0
    const totalFailure: { code: string; reason: string }[] = []

    for (const alert of domainObject) {
      try {
        await this.prisma.alert.upsert({
          where: { id: alert.id },
          update: {
            type: alert.type === 'Fire+Smoke' ? 'FireAndSmoke' : alert.type,
            time: alert.time,
            approved: alert.approved,
            approvedBy: alert.approvedBy || null,
            updatedAt: alert.updatedAt,
          },
          create: {
            id: alert.id,
            type: alert.type === 'Fire+Smoke' ? 'FireAndSmoke' : alert.type,
            time: alert.time,
            approved: alert.approved,
            approvedBy: alert.approvedBy || null,
            createdAt: alert.createdAt,
            updatedAt: alert.updatedAt,
          },
        })
      } catch (error: { code: string; message: string } | any) {
        totalFailure.push({
          code: error.code || 'UNKNOWN',
          reason: error.message || 'Erro ao inserir/atualizar usuário',
        })
      }
    }

    return {
      totalInsert: totalInsert,
      totalFailure: totalFailure,
    }
  }

  public async upsert(alert: AlertEntity): Promise<void> {
    await this.prisma.alert.upsert({
      where: { id: alert.id },
      update: {
        type: alert.type === 'Fire+Smoke' ? 'FireAndSmoke' : alert.type,
        time: alert.time,
        approved: alert.approved,
        approvedBy: alert.approvedBy || null,
        updatedAt: alert.updatedAt,
      },
      create: {
        id: alert.id,
        type: alert.type === 'Fire+Smoke' ? 'FireAndSmoke' : alert.type,
        time: alert.time,
        approved: alert.approved,
        approvedBy: alert.approvedBy || null,
        createdAt: alert.createdAt,
        updatedAt: alert.updatedAt,
      },
    })
  }
}
