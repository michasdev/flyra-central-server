import EventEmitter from 'node:events'

import { IEventContract } from '@shared/domain/contracts/events/ICommunicationEvents.contract'

export class CommunicationEvents implements IEventContract {
  private emitters: Record<string, EventEmitter> = {}
  
  public async create (emitterName: string): Promise<void> {
    const emitter = new EventEmitter()
    this.emitters[emitterName] = emitter
  }
  
  public async onEvent <T = any> (emitterName: string): Promise<T> {
    return new Promise((resolve) => {
      this.emitters[emitterName].once('message', resolve)
    })
  }
  
  public destroy (emitterName: string): void {
    if (this.emitters[emitterName]) {
      this.emitters[emitterName].removeAllListeners()
      delete this.emitters[emitterName]
    }
  }
  
  public sendMessage<T = any>(emitterName: string, message: T): void {
    if (this.emitters[emitterName]) {
      this.emitters[emitterName].emit('message', message)
    }
  }
}
