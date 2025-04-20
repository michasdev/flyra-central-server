import { Command } from '@nestjs/cqrs'

import { SendResetPasswordCodeUseCase } from '@auth/application/useCases/generation/send-reset-password-code.useCase'

export class ResetPasswordCommand extends Command<SendResetPasswordCodeUseCase.Output> {
  constructor(
    public readonly email: string,
    public readonly type: 'reset' | 'set',
  ) {
    super()
  }
}
