import { InjectQueue } from '@nestjs/bull'
import { EventsHandler, IEventHandler } from '@nestjs/cqrs'
import { Queue } from 'bull'

import { LoginCodeGeneratedEvent } from '@auth/application/events/login-code-generated.event'

@EventsHandler(LoginCodeGeneratedEvent)
export class LoginCodeGeneratedHandler
  implements IEventHandler<LoginCodeGeneratedEvent>
{
  constructor(
    @InjectQueue('emailSending')
    private readonly mailQueue: Queue,
  ) {}

  async handle(event: LoginCodeGeneratedEvent) {
    await this.mailQueue.add('send-login-code', {
      to: event.email,
      code: event.code,
    })
  }
}
