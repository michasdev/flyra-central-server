import { Inject } from '@nestjs/common'
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs'

import { SignInCommand } from '@auth/application/commands/sign-in.command'
import { SignInUseCase } from '@auth/application/useCases/validation/sign-in.useCase'

@CommandHandler(SignInCommand)
export class SignInCommandHandler implements ICommandHandler<SignInCommand> {
  constructor(
    @Inject(SignInUseCase.PROVIDER)
    private readonly signInUseCase: SignInUseCase,
  ) {}

  async execute(cmd: SignInCommand) {
    const execution = await this.signInUseCase.resolve({
      user: cmd.user,
    })

    if (execution.isLeft()) {
      throw execution.value
    }
    return execution.value
  }
}
