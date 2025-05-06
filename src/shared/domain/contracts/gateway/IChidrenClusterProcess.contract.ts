export interface IChildrenClusterProcessContract {
  spawn: () => void
  publisEvents: (
    events: IChildrenClusterProcessContract.TPublisherEvents,
  ) => void
  dispatchMessage: <T extends string>(message: T) => void
  clear: () => void
}

export interface IChildrenClusterControlsProcessContract {
  shutdown: () => void
}

export namespace IChildrenClusterProcessContract {
  export const PROVIDER = Symbol('IChildrenClusterProcessContract')

  export type TPublisherEvents<SM extends Record<string, any> = object> = {
    onError: (...args: any[]) => void
    onMessage: (...args: any[]) => void
    sendMessage: SM
  }

  export type TMessageChildrenFrom = {
    process: boolean
    reason: string
  }
}
