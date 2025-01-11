import { UserRepositoryContract } from '@/domain/user/contracts/userRepository.contract'
import { UserEntity } from '@/domain/user/entities/userEntity'
import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma.service'

@Injectable()
export class UserRepository implements UserRepositoryContract {
  constructor(private prisma: PrismaService) {}

  create(user: UserEntity): Promise<void> {
    throw new Error('Method not implemented.')
  }
  findByEmail(email: string): Promise<UserEntity | null> {
    throw new Error('Method not implemented.')
  }
  findById(id: string): Promise<UserEntity | null> {
    throw new Error('Method not implemented.')
  }
  save(user: UserEntity): Promise<void> {
    throw new Error('Method not implemented.')
  }
}
