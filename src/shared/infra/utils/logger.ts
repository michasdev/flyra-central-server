import { Logger } from '@nestjs/common'
import Color from 'cli-color'

import { LoggerRoot } from '@shared/domain/core/loggerRoot'

export class LogService extends LoggerRoot {
  private readonly logger: Logger

  private colorRegister = Color.xterm(45)
  private colorLog = Color.xterm(19)
  private colorError = Color.xterm(197)
  private colorInfo = Color.xterm(192).bold
  private colordebug = Color.xterm(201).underline
  private colorWarn = Color.xterm(12).underline

  private constructor (
    private readonly rootName: string
  ) {
    super()
    this.logger = new Logger(this.rootName)
    this.logger.verbose(this.colorRegister('Registration logger with success'))
  } 

  public static register (nameRoot: string): LoggerRoot {
    return new LogService(nameRoot)
  }

  public log (message: string): void {
    this.logger.log(this.colorLog(message.toUpperCase()))
  }

  public warn (message: string): void {
    this.logger.warn(this.colorWarn(message.toUpperCase()))
  }

  public error (message: string, error: any): void {
    this.logger.error(this.colorError(message.toUpperCase()), error)
  }

  public info (message: string): void {
    this.logger.warn(this.colorInfo(message.toUpperCase()))
  }

  public debug (message: string): void {
    this.logger.debug(this.colordebug(message.toUpperCase()))
  }
}
