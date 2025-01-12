import { $Enums } from '@prisma/client'
import { Replace } from '@shared/utils'
import { Exclude, Expose } from 'class-transformer'
import { randomUUID } from 'crypto'

export interface IUserSchema {
  name: string
  email: string
  password: string
  organizationId: string
  role: $Enums.UserRole
  createdAt: Date
  updatedAt: Date
}

export class UserEntity {
  @Exclude()
  private props: IUserSchema

  @Exclude()
  private _id: string

  constructor(
    props: Replace<
      IUserSchema,
      { createdAt?: Date; updatedAt?: Date; role?: $Enums.UserRole }
    >,
    options: { id?: string } = {}
  ) {
    this.props = {
      ...props,
      createdAt: props.createdAt || new Date(),
      updatedAt: props.updatedAt || new Date(),
      role: props.role || $Enums.UserRole.USER
    }
    this._id = options.id || randomUUID()
  }

  @Expose()
  get id(): string {
    return this._id
  }

  @Expose()
  get role(): $Enums.UserRole {
    return this.props.role
  }

  set role(role: $Enums.UserRole) {
    this.props.role = role
  }

  @Expose()
  get organizationId(): string {
    return this.props.organizationId
  }

  set organizationId(organizationId: string) {
    this.props.organizationId = organizationId
  }

  @Expose()
  get email(): string {
    return this.props.email
  }

  set email(email: string) {
    this.props.email = email
  }

  @Exclude()
  get password(): string {
    return this.props.password
  }

  set password(password: string) {
    this.props.password = password
  }

  @Expose()
  get name(): string {
    return this.props.name
  }

  set name(name: string) {
    this.props.name = name
  }

  @Expose()
  get createdAt(): Date {
    return this.props.createdAt
  }

  @Expose()
  get updatedAt(): Date {
    return this.props.updatedAt
  }
}
