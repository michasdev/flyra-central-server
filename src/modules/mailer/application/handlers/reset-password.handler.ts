import { InjectQueue } from '@nestjs/bull'
import { EventsHandler, IEventHandler } from '@nestjs/cqrs'
import { Queue } from 'bull'

import { ResetPasswordEvent } from '@auth/application/events/reset-password.event'

@EventsHandler(ResetPasswordEvent)
export class ResetPasswordEventHandler
  implements IEventHandler<ResetPasswordEvent>
{
  constructor(
    @InjectQueue('emailSending')
    private readonly mailQueue: Queue,
  ) {}

  async handle(event: ResetPasswordEvent) {
    await this.mailQueue.add('send-reset-password-code', {
      to: event.email,
      resetLink: event.resetLink,
    })
  }
}
