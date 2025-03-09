import { IPresententationProtocol } from '@shared/domain/contracts/presentation/IProtocols.contract'
import {
  BaseProjectError,
  ERROR_PROTOCOLS,
} from '@shared/domain/protocols/baseProjectErrors'

describe('BaseProjectError', () => {
  class CustomError extends BaseProjectError {
    public constructor(cause?: string) {
      super(ERROR_PROTOCOLS.BAD_REQUEST, 'Custom error message', cause)
    }
  }

  let sut: IPresententationProtocol<null>

  beforeEach(() => {
    jest.clearAllMocks()
    sut = new CustomError()
  })

  it('Should have the correct protocol', () => {
    const response = sut.getProtocol()
    expect(response.data).toBeNull()
    expect(response.statusCode).toBe(400)
    expect(response.message).toBe('Custom error message')
    expect(response.statusMessage).toBe('Bad request')
  })

  it('Should have cause if set cause error', () => {
    const newSut: BaseProjectError = new CustomError('cause error')
    expect(newSut.getCauseError()).toBe('cause error')
  })

  it('Should return default message if not set message', () => {
    class CustomErrorNotProps extends BaseProjectError {
      public constructor() {
        super()
      }
    }

    const newSut: BaseProjectError = new CustomErrorNotProps()
    expect(newSut.message).toBe('An unexpected error occurred')
    expect(newSut.status).toBe(500)
    expect(newSut.getCauseError()).toBeUndefined()
    expect(newSut.getProtocol().message).toBe('An unexpected error occurred')
    expect(newSut.getProtocol().statusCode).toBe(500)
    expect(newSut.getProtocol().statusMessage).toBe(
      ERROR_PROTOCOLS.INTERNAL_SERVER_ERROR,
    )
    expect(newSut.getProtocol().data).toBeNull()
  })
})
