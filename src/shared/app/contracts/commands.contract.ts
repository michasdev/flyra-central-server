import { SingleBar } from 'cli-progress'

import {
  IDAOMapperContract,
  IGenericRepositoryContract,
} from '@shared/domain/contracts'

export type ProgressBarCommandsContract = () => SingleBar

export type ClusterRepositoriesCommandsContract<from, to> = (
  newInputs?: ClusterRepositoriesCommandsContract.ICommandClusterData<from, to>,
) => ClusterRepositoriesCommandsContract.ICommandClusterData<from, to>
export namespace ClusterRepositoriesCommandsContract {
  export type ICommandClusterData<fromEntity, domainEntity> = {
    DOMMapper: IDAOMapperContract<fromEntity, domainEntity>
    toRepository: IGenericRepositoryContract<domainEntity>
  }
}

export type CheckMemoryInUseCommandsContract = () => Promise<void>
