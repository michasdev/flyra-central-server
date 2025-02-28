import { IPresententationProtocol } from '@shared/domain/contracts/presentation/protocols.contract'
export interface BaseController<DTO, Output> {
  perform: (props: DTO) => Promise<IPresententationProtocol<Output>>
}