import { UserRepositoryContract } from '@/domain/user/contracts/userRepository.contract'
import { UserEntity } from '@/domain/user/entities/userEntity'
import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma.service'
import { UserMapper } from '../mappers/userMapper'

@Injectable()
export class UserRepository implements UserRepositoryContract {
  constructor(private prisma: PrismaService) {}

  async create(user: UserEntity): Promise<void> {
    await this.prisma.user.create({
      data: UserMapper.toPersistence(user)
    })
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({
      where: {
        email
      }
    })

    if (!user) return null
    return UserMapper.toDomain(user)
  }

  async findById(id: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({
      where: {
        id
      }
    })

    if (!user) return null
    return UserMapper.toDomain(user)
  }

  async update(user: UserEntity): Promise<void> {
    await this.prisma.user.update({
      where: {
        id: user.id
      },
      data: UserMapper.toPersistence(user)
    })
  }
}
