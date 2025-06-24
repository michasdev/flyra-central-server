import { IPresententationProtocol } from '@shared/domain/contracts/presentation/IProtocols.contract'

export class BaseProjectAccept<Output>
  implements IPresententationProtocol<Output>
{
  private constructor(
    private readonly data: Output,
    private readonly statusCode: number,
    private readonly statusMessage: string,
  ) {}

  public getProtocol(
    message?: string,
  ): IPresententationProtocol.Protocol<Output> {
    return {
      statusCode: this.statusCode,
      data: this.data,
      message: message ?? 'Request completed successfully.',
      statusMessage: this.statusMessage,
    }
  }

  public static OK<Output>(data: Output): BaseProjectAccept<Output> {
    return new BaseProjectAccept<Output>(data, 200, 'OK')
  }

  public static NO_CONTENT(): BaseProjectAccept<null> {
    return new BaseProjectAccept(null, 201, 'No content')
  }
}
