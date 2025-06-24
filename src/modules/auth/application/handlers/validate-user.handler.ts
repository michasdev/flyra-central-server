import { Inject } from '@nestjs/common'
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs'

import { ValidateUserCommand } from '@auth/application/commands/validate-user.command'
import { ValidateUserUseCase } from '@auth/application/useCases/validation/validate-user.useCase'

@CommandHandler(ValidateUserCommand)
export class ValidateUserHandler
  implements ICommandHandler<ValidateUserCommand>
{
  constructor(
    @Inject(ValidateUserUseCase.PROVIDER)
    private readonly validateUserUseCase: ValidateUserUseCase,
  ) {}

  async execute(cmd: ValidateUserCommand) {
    const execution = await this.validateUserUseCase.resolve({
      email: cmd.email,
      password: cmd.password,
    })

    if (execution.isLeft()) {
      throw execution.value
    }
    return execution.value
  }
}
