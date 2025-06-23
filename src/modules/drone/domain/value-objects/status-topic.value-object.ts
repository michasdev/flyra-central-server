import { Result, ValueObject } from '@shared/domain/core'

export type TStatusTopicProps = {
  ramUsage: number
  cpuUsage: number
  diskUsage: number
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
