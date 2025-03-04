import { VerificationCodeEntity, VerificationCodeType } from '@auth/domain/entities/verificationCodeEntity'
import { MapperContract } from '@shared/domain/contracts/services/mapper.contract'
import { VerificationCodes as VerificationCodeRaw } from '@prisma/client'

export class VerificationCodeMapper implements MapperContract {
  static toPersistence(target: VerificationCodeEntity): VerificationCodeRaw {
    return {
        id: target.id,
        createdAt: target.createdAt,
        expiresAt: target.expiresAt,
        code: target.code,
        type: target.type,
        used: target.used,
        userId: target.userId,
    }
  }

  static toDomain(target: VerificationCodeRaw): VerificationCodeEntity {
    return new VerificationCodeEntity(
      {
        createdAt: target.createdAt,
        expiresAt: target.expiresAt,
        code: target.code,
        type: target.type as VerificationCodeType,
        used: target.used,
        userId: target.userId,
      },
      { id: target.id }
    )
  }
}
