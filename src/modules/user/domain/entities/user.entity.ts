import { Exclude, Expose } from 'class-transformer'

import { BaseDomainEntity, Entity } from '@shared/domain/core'

import { ERoles } from '@user/domain/enums/roles.enum'

export type TUserEntityProps = {
  name: string
  id: string
  email: string
  password: string
  role: ERoles
  isVerified: boolean
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  organizationId: string
  teamIDs: string[]
} & BaseDomainEntity

export class UserEntity extends Entity<TUserEntityProps> {
  constructor(props: TUserEntityProps, isNew: boolean = false) {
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
  public get email(): string {
    return this.props.email
  }

  @Exclude()
  public get password(): string {
    return this.props.password
  }

  @Expose()
  public get role(): ERoles {
    return this.props.role
  }

  @Exclude()
  public get isVerified(): boolean {
    return this.props.isVerified
  }

  @Expose()
  public get teamIDs(): string[] {
    return this.props.teamIDs || []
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

  @Exclude()
  public get deletedAt(): Date | null {
    return this.props.deletedAt
  }

  public get isNew(): boolean {
    const fiveDaysInMillis = 5 * 24 * 60 * 60 * 1000
    return (
      !this.props.createdAt ||
      new Date().getTime() - new Date(this.props.createdAt).getTime() <=
        fiveDaysInMillis
    )
  }

  public get isDeleted(): boolean {
    return !!this.props.deletedAt
  }

  public equals(id: string): boolean {
    return this._id === id
  }

  public getPropsCopy(): TUserEntityProps {
    return this.props
  }
}
