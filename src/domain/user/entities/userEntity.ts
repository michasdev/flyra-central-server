import { Replace } from '@shared/utils'
import { randomUUID } from 'crypto'

export interface IUserSchema {
  name: string
  email: string
  password: string
  organizationId: string
  role?: UserRole
  createdAt: Date
  updatedAt: Date
}

export class UserEntity {
  private props: IUserSchema
  private _id: string

  constructor(
    props: Replace<IUserSchema, { createdAt?: Date; updatedAt?: Date }>,
    options: { id?: string } = {}
  ) {
    this.props = {
      ...props,
      createdAt: props.createdAt || new Date(),
      updatedAt: props.updatedAt || new Date(),
      role: props.role || UserRole.USER
    }
    this._id = options.id || randomUUID()
  }

  get id(): string {
    return this._id
  }

  get role(): UserRole {
    return this.props.role || UserRole.USER
  }

  set role(role: UserRole) {
    this.props.role = role
  }

  get organizationId(): string {
    return this.props.organizationId
  }

  set organizationId(organizationId: string) {
    this.props.organizationId = organizationId
  }

  get email(): string {
    return this.props.email
  }

  set email(email: string) {
    this.props.email = email
  }

  get password(): string {
    return this.props.password
  }

  set password(password: string) {
    this.props.password = password
  }

  get name(): string {
    return this.props.name
  }

  set name(name: string) {
    this.props.name = name
  }

  get createdAt(): Date {
    return this.props.createdAt
  }

  get updatedAt(): Date {
    return this.props.updatedAt
  }
}

export enum UserRole {
  SYSTEM_ADMIN = 'SYSTEM_ADMIN',
  ORGANIZATION_ADMIN = 'ORGANIZATION_ADMIN',
  USER = 'USER'
}
