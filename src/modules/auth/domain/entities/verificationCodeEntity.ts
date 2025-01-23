import { Replace } from '@shared/utils'
import { randomUUID } from 'crypto'

export enum VerificationCodeType {
  EMAIL_VERIFICATION = 'EMAIL_VERIFICATION',
  PASSWORD_RECOVERY = 'PASSWORD_RECOVERY',
  LOGIN_CODE = 'LOGIN_CODE'
}

export interface IVerificationCodeSchema {
  userId: string
  code: string
  used: boolean
  type: VerificationCodeType
  expiresAt: Date
  createdAt: Date
}

export class VerificationCodeEntity {
  private props: IVerificationCodeSchema
  private _id: string

  constructor(
    props: Replace<
      IVerificationCodeSchema,
      { createdAt?: Date; code?: string; used?: boolean }
    >,
    options: { id?: string } = {}
  ) {
    this.props = {
      ...props,
      createdAt: props.createdAt || new Date(),
      used: props.used || false,
      code: props.code || Math.floor(100000 + Math.random() * 900000).toString() //codigo de 6 digitos aleatorio
    }
    this._id = options.id || randomUUID()
  }

  get id(): string {
    return this._id
  }

  get code(): string {
    return this.props.code
  }

  set code(code: string) {
    this.props.code = code
  }

  get userId(): string {
    return this.props.userId
  }

  set userId(userId: string) {
    this.props.userId = userId
  }

  get used(): boolean {
    return this.props.used
  }

  set used(used: boolean) {
    this.props.used = used
  }

  get type(): VerificationCodeType {
    return this.props.type
  }

  set type(type: VerificationCodeType) {
    this.props.type = type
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
