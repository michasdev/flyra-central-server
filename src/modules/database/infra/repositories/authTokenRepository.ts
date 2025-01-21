import { AuthTokenRepositoryContract } from '@auth/domain/contracts/authTokenRepository.contract'
import { Injectable } from '@nestjs/common'
import { PrismaService } from '@database/infra/prisma.service'
import { AuthTokenEntity } from '@auth/domain/entities/authTokenEntity'
import { AuthTokenMapper } from '@database/infra/mappers/authTokenMapper'

@Injectable()
export class AuthTokenRepository implements AuthTokenRepositoryContract {
  constructor(private prisma: PrismaService) {}

  async create(authToken: AuthTokenEntity): Promise<void> {
    await this.prisma.authToken.create({
      data: AuthTokenMapper.toPersistence(authToken)
    })
  }

  async findByToken(token: string): Promise<AuthTokenEntity| null> {
    const authToken = await this.prisma.authToken.findUnique({
      where: {
        token
      }
    })

    if (!authToken) return null
    return AuthTokenMapper.toDomain(authToken)
  }

  async findByUserId(userId: string): Promise<AuthTokenEntity| null> {
    const authToken = await this.prisma.authToken.findFirst({
      where: {
        userId
      }
    })

    if (!authToken) return null
    
    return AuthTokenMapper.toDomain(authToken)
  }

  async findById(id: string): Promise<AuthTokenEntity| null> {
    const authToken = await this.prisma.authToken.findUnique({
      where: {
        id
      }
    })

    if (!authToken) return null
    return AuthTokenMapper.toDomain(authToken)
  }

  async update(authToken: AuthTokenEntity): Promise<void> {
    await this.prisma.authToken.update({
      where: {
        id: authToken.id
      },
      data: AuthTokenMapper.toPersistence(authToken)
    })
  }

  async deleteExpiredTokens(): Promise<number> {
    const deletedTokens = await this.prisma.authToken.deleteMany({
      where: {
        expiresAt: {
          lt: new Date()
        }
      }
    })

    return deletedTokens.count
  }
}
