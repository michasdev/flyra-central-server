import { Exclude, Expose } from 'class-transformer'
import { BME280TopicValueObject } from 'src/modules/drone/domain/value-objects/bme280-topic.value-object'
import { StatusTopicValueObject } from 'src/modules/drone/domain/value-objects/status-topic.value-object'

import { BaseDomainEntity, Entity } from '@shared/domain/core'

import { AlertTopicValueObject } from '../value-objects/alert-topic.value-object'

export type TBroadcastMessageEntityProps = {
  id: string
  droneId: string
  topic: 'bme280' | 'status' | 'gps' | 'alert'
  data:
    | BME280TopicValueObject
    | StatusTopicValueObject
    | AlertTopicValueObject
    | any
  createdAt: Date
  updatedAt: Date
} & BaseDomainEntity

export class BroadcastMessageEntity extends Entity<TBroadcastMessageEntityProps> {
  constructor(props: TBroadcastMessageEntityProps, isNew: boolean = false) {
    super(props, props.id, isNew)
  }

  @Expose()
  public get id(): string {
    return this._id
  }

  @Expose()
  public get droneId(): string {
    return this.props.droneId
  }

  @Expose()
  public get topic(): 'bme280' | 'gps' | 'status' | 'alert' {
    return this.props.topic
  }

  @Expose()
  public get data():
    | BME280TopicValueObject
    | StatusTopicValueObject
    | AlertTopicValueObject
    | any {
    return this.props.data
  }

  @Exclude()
  public get createdAt(): Date {
    return new Date(this.props.createdAt)
  }

  @Exclude()
  public get updatedAt(): Date {
    return this.props.updatedAt
      ? new Date(this.props.updatedAt)
      : this.props.createdAt
  }

  public get isNew(): boolean {
    const fiveDaysInMillis = 5 * 24 * 60 * 60 * 1000
    return (
      !this.props.createdAt ||
      new Date().getTime() - new Date(this.props.createdAt).getTime() <=
        fiveDaysInMillis
    )
  }

  public equals(id: string): boolean {
    return this._id === id
  }

  public getPropsCopy(): TBroadcastMessageEntityProps {
    return this.props
  }
}
