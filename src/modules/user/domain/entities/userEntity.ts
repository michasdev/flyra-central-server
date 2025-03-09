import { BaseDomainEntity } from '@shared/domain/core'

interface IUserEntity extends BaseDomainEntity {
  readonly name: string
  readonly email: string
  readonly password: string
  readonly isActive: boolean
}
