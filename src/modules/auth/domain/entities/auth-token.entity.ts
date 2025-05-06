import { BaseDomainEntity, Entity } from '@shared/domain/core'

export type TAuthTokenEntityProps = {
  id: string
  userId: string
  token: string
  isRevoked: boolean
  issuedAt: Date
  expiresAt: Date
  createdAt: Date
} & BaseDomainEntity

export class AuthTokenEntity extends Entity<TAuthTokenEntityProps> {
  constructor(props: TAuthTokenEntityProps, isNew: boolean = false) {
    super(props, props.id, isNew)
  }

  public get id(): string {
    return this._id
  }

  public get userId(): string {
    return this.props.userId
  }

  public get token(): string {
    return this.props.token
  }

  public get isRevoked(): boolean {
    return this.props.isRevoked
  }

  public get issuedAt(): Date {
    return this.props.issuedAt
  }

  public get expiresAt(): Date {
    return this.props.expiresAt
  }

  public get createdAt(): Date {
    return this.props.createdAt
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

  public getPropsCopy(): TAuthTokenEntityProps {
    return this.props
  }
}
