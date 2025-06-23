import { Exclude, Expose } from 'class-transformer'

import { BaseDomainEntity, Entity } from '@shared/domain/core'

export type TDroneEntityProps = {
  name: string
  id: string
  description?: string
  status: 'offline' | 'online' | 'maintenance'
  lastSeen?: Date
  teamId: string
  createdAt: Date
  updatedAt: Date
  organizationId: string
} & BaseDomainEntity

export class DroneEntity extends Entity<TDroneEntityProps> {
  constructor(props: TDroneEntityProps, isNew: boolean = false) {
    super(props, props.id, isNew)
  }

  @Expose()
  public get id(): string {
    return this._id
  }

  @Expose()
  public get name(): string {
    return this.props.name
  }

  @Expose()
  public get status(): 'offline' | 'online' | 'maintenance' {
    return this.props.status
  }

  @Expose()
  public get lastSeen(): Date | undefined {
    return this.props.lastSeen
  }

  @Expose()
  public get teamId(): string {
    return this.props.teamId
  }

  @Expose()
  public get description(): string | undefined {
    return this.props.description
  }

  @Expose()
  public get organizationId(): string {
    return this.props.organizationId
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

  public getPropsCopy(): TDroneEntityProps {
    return this.props
  }
}
