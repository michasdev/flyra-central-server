export type IManagerProcessContract = (inputs: IManagerProcessContract.Input) => IManagerProcessContract.Output
export namespace IManagerProcessContract {
    export const PROVIDER = Symbol('ClusterizersManager')
    export type Input = {
      entityName: string
      onMessage: (...args: any[]) => void
      onError: (error: any, message: string, totalFailure?: number) => Promise<void>
    }
  
    export type Output = {
      sendToChild: <T>({ message }: {
        message: T[];
      }) => void;
      killAll: () => void;
    }
}
