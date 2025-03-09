import { IPresententationProtocol } from '@shared/domain/contracts/presentation/IProtocols.contract'

export abstract class BaseProjectError
  extends Error
  implements IPresententationProtocol<null>
{
  public readonly status: number

  public constructor(
    private readonly _type: ERROR_PROTOCOLS = ERROR_PROTOCOLS.INTERNAL_SERVER_ERROR,
    private readonly _message:
      | string
      | string[] = 'An unexpected error occurred',
    private readonly _cause?: string,
  ) {
    super()
    super.message = this._message as string
    this.name = this._type
    this.status = ERROR_STATUS_MAP[this._type] || 500
  }

  public getProtocol(): IPresententationProtocol.Protocol<null> {
    return {
      statusCode: this.status,
      statusMessage: this._type,
      message: this.message,
      data: null,
    }
  }

  public getCauseError() {
    return this._cause
  }
}

export enum ERROR_PROTOCOLS {
  BAD_REQUEST = 'Bad request',
  UNAUTHORIZED = 'Unauthorized',
  FORBIDDEN = 'Forbidden',
  NOT_FOUND = 'Not found',
  METHOD_NOT_ALLOWED = 'Method not allowed',
  CONFLICT = 'conflic',
  BAD_TIMEOUT_OPERATION = 'Bad timeout operation',
  INTERNAL_SERVER_ERROR = 'INTERNAL_SERVER_ERROR',
  NOT_IMPLEMENTED = 'Not Implemeted',
  BAD_GATEWAY = 'Bad gateway',
  SERVICE_UNAVAILABLE = 'Service unavailable',
}

const ERROR_STATUS_MAP: { [key in ERROR_PROTOCOLS]: number } = {
  [ERROR_PROTOCOLS.BAD_REQUEST]: 400,
  [ERROR_PROTOCOLS.UNAUTHORIZED]: 401,
  [ERROR_PROTOCOLS.FORBIDDEN]: 403,
  [ERROR_PROTOCOLS.NOT_FOUND]: 404,
  [ERROR_PROTOCOLS.BAD_TIMEOUT_OPERATION]: 409,
  [ERROR_PROTOCOLS.METHOD_NOT_ALLOWED]: 405,
  [ERROR_PROTOCOLS.CONFLICT]: 409,
  [ERROR_PROTOCOLS.INTERNAL_SERVER_ERROR]: 500,
  [ERROR_PROTOCOLS.NOT_IMPLEMENTED]: 501,
  [ERROR_PROTOCOLS.BAD_GATEWAY]: 502,
  [ERROR_PROTOCOLS.SERVICE_UNAVAILABLE]: 503,
}
