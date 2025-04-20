import { Command } from '@nestjs/cqrs'

import { ValidateUserUseCase } from '@auth/application/useCases/validation/validate-user.useCase'

export class ValidateUserCommand extends Command<ValidateUserUseCase.Output> {
  constructor(
    public readonly email: string,
    public readonly password: string,
  ) {
    super()
  }
}
