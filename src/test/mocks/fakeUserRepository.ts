import { UserRepositoryContract } from '@domain/user/contracts/userRepository.contract'
import { UserEntity } from '@domain/user/entities/userEntity'
import { Injectable } from '@nestjs/common'

export class FakeUserRepository implements UserRepositoryContract {
  public users: UserEntity[] = []
  findByEmail(email: string): Promise<UserEntity | null> {
    return Promise.resolve(
      this.users.find((user) => user.email === email) || null
    )
  }
  findById(id: string): Promise<UserEntity | null> {
    return Promise.resolve(this.users.find((user) => user.id === id) || null)
  }
  update(user: UserEntity): Promise<void> {
    const { id, ...toUpdateProps } = user
    this.users.map((user) =>
      user.id === id ? { ...user, ...toUpdateProps } : user
    )
    return Promise.resolve()
  }
  create(user: UserEntity): Promise<void> {
    this.users.push(user)
    return Promise.resolve()
  }
}
