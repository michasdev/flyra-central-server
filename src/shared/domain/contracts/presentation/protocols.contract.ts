export interface IPresententationProtocol<OutputData> {
    getProtocol: (customMessage?: string) => IPresententationProtocol.Protocol<OutputData>
  }
  
  export namespace IPresententationProtocol {
    export type Protocol<OutputData> = {
      statusCode: number
      statusMessage: string
      message: string
      data: OutputData | null
    }
  }