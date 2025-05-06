import { Logger } from '@nestjs/common'

import { LoggerRoot } from '@shared/domain/core/loggerRoot'
import { LogService } from '@shared/infra/utils/logger'

describe('Logger', () => {
  let sut: LoggerRoot

  const loggerSpyLog = jest.spyOn(Logger.prototype, 'log')
  const loggerSpyError = jest.spyOn(Logger.prototype, 'error')
  const loggerSpyVerbose = jest.spyOn(Logger.prototype, 'verbose')
  const loggerSpyWarn = jest.spyOn(Logger.prototype, 'warn')
  const loggerSpyDebug = jest.spyOn(Logger.prototype, 'debug')

  it('Should register logger with sucess', () => {
    sut = LogService.register('testing')
    expect(loggerSpyVerbose).toHaveBeenCalled()
  })

  it('Should log with success', () => {
    sut = LogService.register('testing')
    sut.log('Test log')
    expect(loggerSpyLog).toHaveBeenCalled()
  })

  it('Should log error with success', () => {
    sut = LogService.register('testing')
    sut.error('Test error', new Error('oioi'))
    expect(loggerSpyError).toHaveBeenCalled()
  })

  it('Should log info with success', () => {
    sut = LogService.register('testing')
    sut.info('Test info')
    expect(loggerSpyWarn).toHaveBeenCalled()
  })

  it('Should log debug with success', () => {
    sut = LogService.register('testing')
    sut.debug('Test debug')
    expect(loggerSpyDebug).toHaveBeenCalled()
  })

  it('Should log warn with success', () => {
    sut = LogService.register('testing')
    sut.warn('Test warn')
    expect(loggerSpyWarn).toHaveBeenCalled()
  })
})
