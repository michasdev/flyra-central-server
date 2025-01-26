import { VerificationCodeRepositoryContract } from '@auth/domain/contracts/verificationCodeRepository.contract'
import { Injectable } from '@nestjs/common'
import { PrismaService } from '@database/infra/prisma.service'
import { VerificationCodeEntity } from '@auth/domain/entities/verificationCodeEntity'
import { VerificationCodeMapper } from '@auth/infra/mappers/verificationCodeMapper'
import { VerificationCodeType } from '@prisma/client'

@Injectable()
export class VerificationCodeRepository
  implements VerificationCodeRepositoryContract
{
  constructor(private prisma: PrismaService) {}

  async create(verificationCode: VerificationCodeEntity): Promise<void> {
    await this.prisma.verificationCodes.create({
      data: VerificationCodeMapper.toPersistence(verificationCode)
    })
  }

  async findByCode(
    code: string,
    type: VerificationCodeType,
    userId?: string
  ): Promise<VerificationCodeEntity | null> {
    const verificationCode = await this.prisma.verificationCodes.findFirst({
      where: {
        code,
        type,
        userId
      }
    })

    if (!verificationCode) return null
    return VerificationCodeMapper.toDomain(verificationCode)
  }

  async findByUserId(
    userId: string,
    type: VerificationCodeType
  ): Promise<VerificationCodeEntity | null> {
    const verificationCode = await this.prisma.verificationCodes.findFirst({
      where: {
        userId,
        type
      }
    })

    if (!verificationCode) return null

    return VerificationCodeMapper.toDomain(verificationCode)
  }

  async findById(id: string): Promise<VerificationCodeEntity | null> {
    const verificationCode = await this.prisma.verificationCodes.findUnique({
      where: {
        id
      }
    })

    if (!verificationCode) return null
    return VerificationCodeMapper.toDomain(verificationCode)
  }

  async findByNotExpired(
    userId: string,
    type: VerificationCodeType
  ): Promise<VerificationCodeEntity | null> {
    const verificationCode = await this.prisma.verificationCodes.findFirst({
      where: {
        userId,
        expiresAt: {
          gt: new Date()
        },
        used: false,
        type
      }
    })

    if (!verificationCode) return null
    return VerificationCodeMapper.toDomain(verificationCode)
  }

  async update(verificationCode: VerificationCodeEntity): Promise<void> {
    await this.prisma.verificationCodes.update({
      where: {
        id: verificationCode.id
      },
      data: VerificationCodeMapper.toPersistence(verificationCode)
    })
  }

  async deleteExpired(): Promise<number> {
    console.log(await this.prisma.verificationCodes.findMany())
    console.log(new Date())
    const deletedTokens = await this.prisma.verificationCodes.deleteMany({
      where: {
        OR: [
          {
            expiresAt: {
              lt: new Date()
            }
          },
          {
            used: true
          }
        ]
      }
    })

    return deletedTokens.count
  }
}
