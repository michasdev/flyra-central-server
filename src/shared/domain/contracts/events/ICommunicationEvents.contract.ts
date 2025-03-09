export interface IEventContract {
    create: (emitterName: string) => Promise<void>
    destroy: (emitterName: string) => void
    onEvent: <T = any> (eventName: string) => Promise<T>
    sendMessage: <T = any> (emitterName: string, message: T) => void
}

export namespace IEventContract {
    export const PROVIDER = Symbol('IEventContract')
}
