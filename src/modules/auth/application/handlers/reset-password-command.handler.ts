import { Inject } from '@nestjs/common'
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs'

import { ResetPasswordCommand } from '@auth/application/commands/reset-password.command'
import { SendResetPasswordCodeUseCase } from '@auth/application/useCases/generation/send-reset-password-code.useCase'

@CommandHandler(ResetPasswordCommand)
export class ResetPasswordCommandHandler
  implements ICommandHandler<ResetPasswordCommand>
{
  constructor(
    @Inject(SendResetPasswordCodeUseCase.PROVIDER)
    private readonly resetPasswordUseCase: SendResetPasswordCodeUseCase,
  ) {}

  async execute(cmd: ResetPasswordCommand) {
    const execution = await this.resetPasswordUseCase.resolve({
      email: cmd.email,
      type: cmd.type,
    })

    if (execution.isLeft()) {
      throw execution.value
    }
    return execution.value
  }
}
