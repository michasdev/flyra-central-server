import { Inject } from '@nestjs/common'

import { PrismaService } from '@shared/infra/database/services/prisma.service'

import { IUserRepositoryContract } from '@user/domain/contracts/repositories/user-repository.contract'
import { UserEntity } from '@user/domain/entities/user.entity'
import { UserMapper } from '@user/infra/database/mappers/user.mapper'

export class UserRepository implements IUserRepositoryContract {
  constructor(
    @Inject(UserMapper.PROVIDER)
    private readonly userMapper: UserMapper,
    @Inject(PrismaService.PROVIDER)
    private readonly prisma: PrismaService,
  ) {}

  public async find(
    filter: IUserRepositoryContract.TUserFilter,
  ): Promise<UserEntity | null> {
    const user = await this.prisma.user.findFirst({
      where: filter,
    })
    if (!user) return null
    return this.userMapper.toDomain(user)
  }

  public async findAll(
    filter?: IUserRepositoryContract.TUserFilter,
    limit: number = 10,
  ): Promise<UserEntity[]> {
    const users = await this.prisma.user.findMany({
      where: filter || {}, // Se não passar um filtro, busca todos os usuários
      take: limit,
    })
    return users.map((user) => this.userMapper.toDomain(user))
  }

  public async upsertMany(domainObject: UserEntity[]): Promise<{
    totalInsert: number
    totalFailure: { code: string; reason: string }[]
  }> {
    const totalInsert = 0
    const totalFailure: { code: string; reason: string }[] = []

    for (const user of domainObject) {
      try {
        await this.prisma.user.upsert({
          where: { id: user.id },
          update: {
            name: user.name,
            email: user.email,
            role: user.role,
            password: user.password,
            deletedAt: user.deletedAt,
            isVerified: user.isVerified,
            organizationId: user.organizationId,
          },
          create: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            password: user.password,
            createdAt: user.createdAt,
            deletedAt: user.deletedAt,
            isVerified: user.isVerified,
            organizationId: user.organizationId,
            updatedAt: user.updatedAt,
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

  public async upsert(user: UserEntity): Promise<void> {
    await this.prisma.user.upsert({
      where: { id: user.id },
      update: {
        name: user.name,
        email: user.email,
        role: user.role,
        password: user.password,
        deletedAt: user.deletedAt,
        isVerified: user.isVerified,
        organizationId: user.organizationId,
      },
      create: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        password: user.password,
        createdAt: user.createdAt,
        deletedAt: user.deletedAt,
        isVerified: user.isVerified,
        organizationId: user.organizationId,
        updatedAt: user.updatedAt,
      },
    })
  }
}
