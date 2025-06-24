import { Result, ValueObject } from '@shared/domain/core'

export type TStatusTopicProps = {
  cpuUsage: number
  ramUsage: number
  diskUsage: number
  wifiSignal: number | null
  cpuTemp: number | null
  uptime: number
}

export class StatusTopicValueObject extends ValueObject<TStatusTopicProps> {
  public constructor(props: TStatusTopicProps) {
    super(props)
  }

  public get topic(): 'bme280' | 'gps' | 'status' | 'detection' {
    return 'status'
  }

  public get data(): TStatusTopicProps {
    return this.props
  }

  public static create(
    props: TStatusTopicProps,
  ): Result<StatusTopicValueObject> {
    return Result.ok(new StatusTopicValueObject(props))
  }
}
