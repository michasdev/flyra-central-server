import { Alert as PrismaAlert } from '@prisma/client'

import { IMapperContract } from '@shared/domain/contracts'

import { AlertEntity } from '@drone/domain/entities/alert.entity'

export class AlertMapper implements IMapperContract<PrismaAlert, AlertEntity> {
  toPersistence(target: AlertEntity, generatedId?: number): PrismaAlert {
    return {
      id: target.id,
      type: target.type === 'Fire+Smoke' ? 'FireAndSmoke' : target.type,
      time: target.time,
      approved: target.approved,
      approvedBy: target.approvedBy || null,

      createdAt: target.createdAt,
      updatedAt: target.updatedAt,
    }
  }

  toDomain(target: PrismaAlert): AlertEntity {
    return new AlertEntity({
      id: target.id,
      type: target.type === 'FireAndSmoke' ? 'Fire+Smoke' : target.type,
      time: target.time,
      approved: target.approved,
      approvedBy: target.approvedBy || undefined,

      createdAt: target.createdAt,
      updatedAt: target.updatedAt,
    })
  }
}

export namespace AlertMapper {
  export const PROVIDER = Symbol('ALERT_MAPPER')
}
