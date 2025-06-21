import { Result, ValueObject } from '@shared/domain/core'

export enum EUserTeamRole {
  TEAM_ADMIN = 'TEAM_ADMIN',
  COMMON_USER = 'COMMON_USER',
}

export type TUserTeamProps = {
  customerCode?: NVarChar<10> | null
  segment?: keyof typeof INVENTORIE_SEGMENTS | null
  materialCode: NVarChar<18>
  category?: EUserTeamDiference | null
  timestamp?: Decimal<21, 7>
}

export class UserTeamValueObject extends ValueObject<TUserTeamProps> {
  public constructor(props: TUserTeamProps) {
    super(props)
  }

  public get materialCode() {
    return this.props.materialCode
  }
  public get BRL(): Decimal<15, 2> {
    return this.props.BRL
  }
  public get USD(): Decimal<15, 2> {
    return this.props.USD
  }
  public get timestamp() {
    return this.props.timestamp
  }
  public get customerCode() {
    return this.props.customerCode
  }
  public get segment() {
    return this.props.segment
  }
  public get category() {
    return this.props.category
  }

  public differenceUserTeam() {
    if (!this.props.category) return null

    if (
      this.props.category === EUserTeamDiference.CUSTOMER &&
      this.props.customerCode
    ) {
      return {
        toCustomerCode: this.props.customerCode,
      }
    }

    if (
      this.props.category === EUserTeamDiference.SEGMENT &&
      this.props.segment
    ) {
      return {
        toSegmentCode: this.props.segment,
      }
    }

    return null
  }

  public static create(props: TUserTeamProps): Result<UserTeamValueObject> {
    return Result.ok(new UserTeamValueObject(props))
  }
}
