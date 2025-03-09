import { Logger } from '@nestjs/common'

export function HandleGlobalExceptions (): ClassDecorator {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-function-type
  return (target: Function) => {
    process.on('uncaughtException', (err) => {
      Logger.error('Uncaught Exception', err.stack)
      process.exit(1)
    })

    process.on('unhandledRejection', (reason, promise) => {
      Logger.error('Unhandled Rejection at:', promise, 'reason:', reason)
      process.exit(1)
    })
  }
}
