import { hostname } from 'os'
import { Timer } from 'timer-node'
import { v4 } from 'uuid'

import { AggregateRoot, Result } from '../core'

export type ILogAggregateRoot = {
  runner: string
  successful: number
  totalTime?: string
  totalData: number
  failed: number
  errorMessages: any[]
}

export class LogRootAggregate extends AggregateRoot<ILogAggregateRoot> {
  private readonly cronTimer = new Timer({ label: this.id })

  private constructor(props: ILogAggregateRoot, identity?: string) {
    super(props, identity ?? v4())
    this.checkTimerOrStartTimer()
  }

  public get successful(): number {
    return this.props.successful
  }
  public get totalData(): number {
    return this.props.totalData
  }
  public get failed(): number {
    return this.props.failed
  }
  public get errorMessages(): string[] {
    return this.props.errorMessages
  }
  public get runner(): string {
    return this.props.runner
  }
  public get onMachine(): string {
    return hostname().trim().toUpperCase()
  }
  public get totalTime(): string {
    return this.props.totalTime?.trim() ?? ' inRunning '
  }

  public set setTotalData(value: number) {
    this.props.totalData = value
  }
  public set setSuccessful(value: number) {
    this.props.successful = value
  }
  public set setFailed(value: number) {
    this.props.failed = value
  }

  public incrementFailure(error: any) {
    this.props.errorMessages.push(error)
    this.props.failed = this.props.failed + 1
  }

  public incrementSuccessful() {
    this.props.successful = this.props.successful + 1
  }

  public publishDataMessage(): string {
    const dateNow = new Date()
    const date = dateNow.toLocaleDateString('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    const oclock = dateNow.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    })

    return `${date}, ${oclock}`
  }

  public checkCompletion(): boolean {
    return this.props.failed + this.props.successful === this.props.totalData
  }

  public finishTimer(): void {
    if (this.props.totalTime) return void null
    this.cronTimer.stop()

    const seconds = this.cronTimer.format('%s').padStart(2, '0')
    const minutes = this.cronTimer.format('%m').padStart(2, '0')
    const hours = this.cronTimer.format('%h').padStart(2, '0')

    this.props.totalTime = `${hours}:${minutes}:${seconds}`
  }

  private checkTimerOrStartTimer() {
    if (this.props.totalTime) return void null
    this.cronTimer.start()
  }

  public static create(props: ILogAggregateRoot, identity: string) {
    return Result.ok(new LogRootAggregate(props, identity))
  }
}
