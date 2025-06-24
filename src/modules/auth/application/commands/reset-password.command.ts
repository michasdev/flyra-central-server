import { Command } from '@nestjs/cqrs'

import { SendResetPasswordUseCase } from '@auth/application/useCases/generation/send-reset-password-code.useCase'

export class ResetPasswordCommand extends Command<SendResetPasswordUseCase.Output> {
  constructor(
    public readonly email: string,
    public readonly type: 'reset' | 'set',
  ) {
    super()
  }
}
