import { IPresententationProtocol } from '@shared/domain/contracts/presentation/IProtocols.contract'
import { BaseProjectAccept } from '@shared/domain/protocols/baseProjectAccept'

type MockedAnyOutput = {
  id: number
  name: string
}

describe('BaseProjectAccept', () => {
  const mockedData: MockedAnyOutput[] = Array.from({ length: 10 }).map(
    (_, i) => ({
      id: i + 1,
      name: `Name ${i + 1}`,
    }),
  )

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('Should return Protocol success with data response', () => {
    const sut: IPresententationProtocol<MockedAnyOutput[]> =
      BaseProjectAccept.OK<MockedAnyOutput[]>(mockedData)

    const response = sut.getProtocol()
    expect(response.data).toEqual(mockedData)
    expect(response.statusCode).toBe(200)
    expect(response.message).toBe('Request completed successfully.')
    expect(response.statusMessage).toBe('OK')
  })

  it('Should return not content response with not data response', () => {
    const sut: IPresententationProtocol<null> = BaseProjectAccept.NO_CONTENT()

    const response = sut.getProtocol()
    expect(response.data).toBeNull()
    expect(response.statusCode).toBe(201)
    expect(response.message).toBe('Request completed successfully.')
    expect(response.statusMessage).toBe('No content')
  })
})
