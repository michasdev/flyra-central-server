import { Role } from '@/shared/constants/enums/rolesEnum'
import { Replace } from '@shared/utils'
import { Exclude, Expose } from 'class-transformer'
import { randomUUID } from 'crypto'

export interface IUserSchema {
  name: string
  email: string
  password: string
  organizationId: string
  role: Role
  isVerified: boolean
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
      { createdAt?: Date; updatedAt?: Date, isVerified?: boolean }
    >,
    options: { id?: string } = {}
  ) {
    this.props = {
      ...props,
      createdAt: props.createdAt || new Date(),
      updatedAt: props.updatedAt || new Date(),
      isVerified: props.isVerified || false, 
    }
    this._id = options.id || randomUUID()
  }

  @Expose()
  get id(): string {
    return this._id
  }

  @Expose()
  get isVerified(): boolean {
    return this.props.isVerified
  }

  set isVerified(isVerified: boolean) {
    this.props.isVerified = isVerified
  }

  @Expose()
  get role(): Role {
    return this.props.role
  }

  set role(role: Role) {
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
