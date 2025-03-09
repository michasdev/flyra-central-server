import { v4 } from 'uuid'

export class UUIDRootEntity {
  public constructor () {}

  public generate (): string {
    return v4()
  }
}
