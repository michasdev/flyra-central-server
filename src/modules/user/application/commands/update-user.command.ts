import { Command } from '@nestjs/cqrs'

import { UserEntity } from '@user/domain/entities/user.entity'

export class UpdateUserCommand extends Command<void> {
  constructor(public readonly user: UserEntity) {
    super()
  }
}
