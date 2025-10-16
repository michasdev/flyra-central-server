import { Inject } from '@nestjs/common'
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs'

import { UploadAlertImageCommand } from '@drone/application/commands/upload-alert-image.command'
import { UploadAlertImageUseCase } from '@drone/application/useCases/upload-alert-image.useCase'

@CommandHandler(UploadAlertImageCommand)
export class UploadAlertImageHandler
  implements ICommandHandler<UploadAlertImageCommand>
{
  constructor(
    @Inject(UploadAlertImageUseCase.PROVIDER)
    private readonly uploadAlertImageUseCase: UploadAlertImageUseCase,
  ) {}

  async execute(command: UploadAlertImageCommand) {
    return await this.uploadAlertImageUseCase.resolve({
      imageBase64: command.imageBase64,
      time: command.time,
    })
  }
}
