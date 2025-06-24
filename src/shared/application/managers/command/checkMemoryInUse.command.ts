import { Logger } from '@nestjs/common'

import { CheckMemoryInUseCommandsContract } from '@shared/application/contracts/commands.contract'
import { ICommandContract } from '@shared/domain/contracts/application/ICommands.contract'

export class CheckMemoryInUseCommand
  implements ICommandContract<CheckMemoryInUseCommandsContract>
{
  private static instance: ICommandContract<CheckMemoryInUseCommandsContract> | null =
    null

  private memoryThreshold: number = 4.5 * 1024 * 1024 * 1024
  private isPaused: boolean = false

  private constructor(protected readonly logger: Logger) {}

  public static dispatch(
    logger: Logger,
  ): ICommandContract<CheckMemoryInUseCommandsContract> {
    if (!CheckMemoryInUseCommand?.instance) {
      CheckMemoryInUseCommand.instance = new CheckMemoryInUseCommand(logger)
    }

    return CheckMemoryInUseCommand.instance
  }

  public async trigger(): Promise<void> {
    const memoryUsage = process.memoryUsage()
    const usedMemory = memoryUsage.heapUsed

    if (usedMemory > this.memoryThreshold) {
      this.logger.warn(
        `Memória alta: ${(usedMemory / (1024 * 1024)).toFixed(2)} MB. Pausando...`,
      )
      this.isPaused = true

      while (this.isPaused) {
        await this.delay(1000)
        const updatedMemoryUsage = process.memoryUsage()
        const updatedUsedMemory = updatedMemoryUsage.heapUsed

        if (updatedUsedMemory < this.memoryThreshold) {
          this.logger.log(
            `Memória normalizada: ${(updatedUsedMemory / (1024 * 1024)).toFixed(2)} MB. Continuando...`,
          )
          this.isPaused = false
        }
      }
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }
}
