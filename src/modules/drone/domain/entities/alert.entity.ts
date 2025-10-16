import { Exclude, Expose } from 'class-transformer'

import { BaseDomainEntity, Entity } from '@shared/domain/core'

export type TAlertEntityProps = {
  type: 'Fire' | 'Smoke' | 'Fire+Smoke'
  time: Date
  id: string
  approved: boolean
  approvedBy: string | undefined
  createdAt: Date
  updatedAt: Date
} & BaseDomainEntity

export class AlertEntity extends Entity<TAlertEntityProps> {
  constructor(props: TAlertEntityProps, isNew: boolean = false) {
    super(props, props.id, isNew)
  }

  @Expose()
  public get id(): string {
    return this._id
  }

  @Expose()
  public get type(): 'Fire' | 'Smoke' | 'Fire+Smoke' {
    return this.props.type
  }

  @Expose()
  public get time(): Date {
    return new Date(this.props.time)
  }

  @Expose()
  public get approved(): boolean {
    return this.props.approved
  }

  @Expose()
  public get approvedBy(): string | undefined {
    return this.props.approvedBy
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

  public getPropsCopy(): TAlertEntityProps {
    return this.props
  }
}
