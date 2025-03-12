import { VerificationCodes as PrismaVerificationCode } from '@prisma/client'

import { IMapperContract } from '@shared/domain/contracts'

import { VerificationCodeEntity } from '@auth/domain/entities/verification-code.entity'
import { EVerificationCodeType } from '@auth/domain/enums/verification-code-type.enum'

export class VerificationCodeMapper
  implements IMapperContract<PrismaVerificationCode, VerificationCodeEntity>
{
  toPersistence(
    target: VerificationCodeEntity,
    generatedId?: number,
  ): PrismaVerificationCode {
    return {
      id: target.id,
      code: target.code,
      createdAt: target.createdAt,
      expiresAt: target.expiresAt,
      type: target.type,
      used: target.used,
      userId: target.userId,
    }
  }

  toDomain(target: PrismaVerificationCode): VerificationCodeEntity {
    return new VerificationCodeEntity({
      id: target.id,
      code: target.code,
      createdAt: target.createdAt,
      expiresAt: target.expiresAt,
      type: EVerificationCodeType[target.type],
      used: target.used,
      userId: target.userId,
    })
  }
}

export namespace VerificationCodeMapper {
  export const PROVIDER = Symbol('VERIFICATION_CODE_MAPPER')
}
