import { Exclude, Expose } from 'class-transformer'

import { BaseDomainEntity, Entity } from '@shared/domain/core'

import { UserEntity } from '@user/domain/entities/user.entity'

export type TTeamEntityProps = {
  id: string
  name: string
  description: string | null
  region: string
  organizationId: string
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
  userIDs: string[]
  users?: UserEntity[]
} & BaseDomainEntity

export class TeamEntity extends Entity<TTeamEntityProps> {
  constructor(props: TTeamEntityProps, isNew: boolean = false) {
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
  public get description(): string | null {
    return this.props.description
  }

  @Expose()
  public get region(): string {
    return this.props.region
  }

  @Expose()
  public get organizationId(): string {
    return this.props.organizationId
  }

  @Expose()
  public get userIDs(): string[] {
    return this.props.userIDs || []
  }

  @Exclude()
  public get createdAt(): Date {
    return new Date(this.props.createdAt)
  }

  @Exclude()
  public get users(): UserEntity[] {
    return this.props.users || []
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

  public getPropsCopy(): TTeamEntityProps {
    return this.props
  }

  // Domain methods
  public changeName(newName: string): void {
    if (!newName || newName.trim().length === 0) {
      throw new Error('Team name cannot be empty')
    }
    this.props.name = newName
  }

  public changeRegion(newRegion: string): void {
    if (!newRegion || newRegion.trim().length === 0) {
      throw new Error('Region cannot be empty')
    }
    this.props.region = newRegion
  }
}
