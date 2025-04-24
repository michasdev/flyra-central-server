import { Exclude } from 'class-transformer'

import { type BaseDomainEntity } from './baseDomainEntity'

export abstract class Entity<T extends BaseDomainEntity> {
  @Exclude()
  protected readonly _id: string
  @Exclude()
  protected readonly props: T

  public constructor(
    props: T,
    id: string,
    private readonly _isNew: boolean = false,
  ) {
    this._id = id
    this.props = props
  }

  public get id(): string {
    return this._id
  }

  public get createdAt(): Date {
    return this.props?.createdAt ?? new Date()
  }

  public get updatedAt(): Date {
    return this?.props?.updatedAt ?? new Date()
  }

  public get deletedAt(): Date | null {
    return this?.props?.deletedAt ?? null
  }

  public get isNew(): boolean {
    return this._isNew
  }

  public get isDeleted(): boolean {
    return this?.props?.isDeleted ?? false
  }

  public equals(id: string): boolean {
    return id === this._id
  }
}
