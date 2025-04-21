import { Inject } from '@nestjs/common'
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs'

import { UpdateUserCommand } from '@user/application/commands/update-user.command'
import { UserRepositoryContract } from '@user/domain/contracts/repositories/user-repository.contract'

@CommandHandler(UpdateUserCommand)
export class UpdateUserHandler implements ICommandHandler<UpdateUserCommand> {
  constructor(
    @Inject(UserRepositoryContract.REPOSITORY_INJECTOR)
    private readonly userRepository: UserRepositoryContract,
  ) {}

  async execute(command: UpdateUserCommand): Promise<void> {
    await this.userRepository.upsert(command.user)
  }
}
