import { Command } from '@nestjs/cqrs'

import { ValidateJwtUseCase } from '@auth/application/useCases/validation/validate-jwt.useCase'

export class ValidateJwtCommand extends Command<ValidateJwtUseCase.Output> {
  constructor(
    public readonly token: string,
    public readonly userId: string,
  ) {
    super()
  }
}
