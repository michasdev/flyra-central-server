import { BaseDomainEntity, Entity } from '@shared/domain/core'

import { EVerificationCodeType } from '@auth/domain/enums/verification-code-type.enum'

export type TVerificationCodeEntityProps = {
  id: string
  userId: string
  code: string
  type: EVerificationCodeType
  used: boolean
  expiresAt: Date
  createdAt: Date
} & BaseDomainEntity

export class VerificationCodeEntity extends Entity<TVerificationCodeEntityProps> {
  constructor(props: TVerificationCodeEntityProps, isNew: boolean = false) {
    super(props, props.id, isNew)
  }

  public get id(): string {
    return this._id
  }

  public get userId(): string {
    return this.props.userId
  }

  public get code(): string {
    return this.props.code
  }

  public get used(): boolean {
    return this.props.used
  }

  public get type(): EVerificationCodeType {
    return this.props.type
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

  public static generateCode(): string {
    return Math.floor(100000 + Math.random() * 900000).toString()
  }

  public isExpired(): boolean {
    const now = new Date()
    return this.props.expiresAt.getTime() < now.getTime()
  }

  public getPropsCopy(): TVerificationCodeEntityProps {
    return this.props
  }
}
