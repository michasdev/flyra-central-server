import seriabler from 'esserializer'

import { ISeriableDataContract } from '@shared/domain/contracts/gateway/ISerializableData.contract'
import { Serializable } from '@shared/infra/utils/serializable'

jest.mock('esserializer', () => ({
  serialize: jest.fn(),
}))

describe('Serializable', () => {
  let serializable: ISeriableDataContract

  beforeEach(() => {
    serializable = new Serializable()
  })

  it('Should serialize data using esserializer', () => {
    const mockData = { key: 'value' }
    const mockSerializedData = JSON.stringify(mockData)

    ;(seriabler.serialize as jest.Mock).mockReturnValue(mockSerializedData)

    const result = serializable.serialize(mockData)

    expect(seriabler.serialize).toHaveBeenCalledWith(mockData)
    expect(result).toBe(mockSerializedData)
  })

  it('Should handle serialization of different data types', () => {
    const mockData = [1, 2, 3]
    const mockSerializedData = JSON.stringify(mockData)

    ;(seriabler.serialize as jest.Mock).mockReturnValue(mockSerializedData)

    const result = serializable.serialize(mockData)

    expect(seriabler.serialize).toHaveBeenCalledWith(mockData)
    expect(result).toBe(mockSerializedData)
  })
})
