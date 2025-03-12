import { Prisma } from '@prisma/client'

import {
  IFilterInterface,
  IGenericRepositoryContract,
} from '@shared/domain/contracts/gateway/IGenericRepository.contract'

import { VerificationCodeEntity } from '@auth/domain/entities/verification-code.entity'
import { EVerificationCodeType } from '@auth/domain/enums/verification-code-type.enum'

export abstract class VerificationCodeRepositoryContract
  implements IGenericRepositoryContract<VerificationCodeEntity>
{
  abstract find(
    filter: VerificationCodeRepositoryContract.TVerificationCodeFilter,
  ): Promise<VerificationCodeEntity | null>

  abstract findByCode(
    code: string,
    type: EVerificationCodeType,
    userId?: string,
  ): Promise<VerificationCodeEntity | null>

  abstract findByUserId(
    userId: string,
    type: EVerificationCodeType,
  ): Promise<VerificationCodeEntity | null>

  abstract findByNotExpired(
    userId: string,
    type: EVerificationCodeType,
  ): Promise<VerificationCodeEntity | null>

  abstract findAll(
    filter?: VerificationCodeRepositoryContract.TVerificationCodeFilter,
    limit?: number,
  ): Promise<VerificationCodeEntity[]>

  abstract upsertMany(
    domainObject: VerificationCodeEntity[],
  ): Promise<{
    totalInsert: number
    totalFailure: { code: string; reason: string }[]
  }>

  abstract upsert(verificationCode: VerificationCodeEntity): Promise<void>

  abstract deleteExpired(): Promise<{ totalDeleted: number }>
}

export namespace VerificationCodeRepositoryContract {
  export const USER_REPOSITORY_INJECTOR = Symbol(
    'VerificationCodeRepositoryContract',
  )
  export type TVerificationCodeFilter =
    IFilterInterface<Prisma.VerificationCodesWhereInput>
  export type TDOVerificationCodeRepository = {
    verificationCodes: IGenericRepositoryContract<VerificationCodeEntity>
  }
}
