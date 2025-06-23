import { Result, ValueObject } from '@shared/domain/core'

export type TBME280TopicProps = {
  pressure: number
  temperature: number
  humidity: number
}

export class BME280TopicValueObject extends ValueObject<TBME280TopicProps> {
  public constructor(props: TBME280TopicProps) {
    super(props)
  }

  public get topic(): 'bme280' | 'gps' | 'status' | 'detection' {
    return 'bme280'
  }

  public get data(): TBME280TopicProps {
    return this.props
  }

  public static create(
    props: TBME280TopicProps,
  ): Result<BME280TopicValueObject> {
    return Result.ok(new BME280TopicValueObject(props))
  }
}
