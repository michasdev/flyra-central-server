import seriabler from 'esserializer'

import { ISeriableDataContract } from '@shared/domain/contracts/gateway/ISerializableData.contract'

export class Serializable implements ISeriableDataContract {
  public constructor () {}

  public serialize <D>(data: D): string {
    return seriabler.serialize(data)
  }
}
