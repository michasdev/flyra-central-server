import { Inject } from '@nestjs/common'
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs'

import { ValidateJwtCommand } from '@auth/application/commands/validate-jwt.command'
import { ValidateJwtUseCase } from '@auth/application/useCases/validation/validate-jwt.useCase'

@CommandHandler(ValidateJwtCommand)
export class ValidateJwtHandler implements ICommandHandler<ValidateJwtCommand> {
  constructor(
    @Inject(ValidateJwtUseCase.PROVIDER)
    private readonly validateJwtUseCase: ValidateJwtUseCase,
  ) {}

  async execute(cmd: ValidateJwtCommand) {
    const execution = await this.validateJwtUseCase.resolve({
      token: cmd.token,
      userId: cmd.userId,
    })

    if (execution.isLeft()) {
      throw execution.value
    }
    return execution.value
  }
}
