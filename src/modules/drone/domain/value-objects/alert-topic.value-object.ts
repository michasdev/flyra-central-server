import { Result, ValueObject } from '@shared/domain/core'

export type TAlertTopicProps = {
  type: 'Fire' | 'Smoke' | 'Fire+Smoke'
  time: Date
}

export class AlertTopicValueObject extends ValueObject<TAlertTopicProps> {
  public constructor(props: TAlertTopicProps) {
    super(props)
  }

  public get topic(): 'bme280' | 'gps' | 'status' | 'alert' {
    return 'alert'
  }

  public get data(): TAlertTopicProps {
    return this.props
  }

  public static create(props: TAlertTopicProps): Result<AlertTopicValueObject> {
    return Result.ok(new AlertTopicValueObject(props))
  }
}
