import { IPresententationProtocol } from '@shared/domain/contracts/presentation/IProtocols.contract'

export interface IBaseControllerContract<DTO, Output> {
  perform: (props: DTO) => Promise<IPresententationProtocol<Output>>
}
