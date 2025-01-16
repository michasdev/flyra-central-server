import { Replace } from '@shared/utils'
import { randomUUID } from 'crypto'

export interface IAuthTokenSchema {
  userId: string
  token: string
  isRevoked: boolean
  issuedAt: Date
  expiresAt: Date
  createdAt: Date
  revokedAt?: Date
}

export class AuthTokenEntity {
  private props: IAuthTokenSchema
  private _id: string

  constructor(
    props: Replace<IAuthTokenSchema, { revokedAt?: Date }>,
    options: { id?: string } = {}
  ) {
    this.props = {
      ...props,
      createdAt: props.createdAt || new Date(),
      issuedAt: props.issuedAt || new Date(),
      isRevoked: props.isRevoked || false,
    }
    this._id = options.id || randomUUID()
  }

  get id(): string {
    return this._id
  }

  get token(): string {
    return this.props.token
  }

  set token(token: string) {
    this.props.token = token
  }

  get isRevoked(): boolean {
    return this.props.isRevoked
  }

  set isRevoked(revoked: boolean) {
    this.props.isRevoked = revoked
  }

  get userId(): string {
    return this.props.userId
  }

  set userId(userId: string) {
    this.props.userId = userId
  }

  get issuedAt(): Date {
    return this.props.issuedAt
  }

  set issuedAt(date: Date) {
    this.props.issuedAt = date
  }

  get expiresAt(): Date {
    return this.props.expiresAt
  }

  set expiresAt(date: Date) {
    this.props.expiresAt = date
  }

  get createdAt(): Date {
    return this.props.createdAt
  }
}
