import { Logger } from '@nestjs/common'

import { DomainEvents } from '@shared/domain/events/domainEvents'

import { type IDomainEventContract } from '../contracts/events/IDomainEvent.contract'

import { type BaseDomainEntity } from './baseDomainEntity'
import { Entity } from './domainEntity'
import { Result } from './result'

type DomainExtends<T> = T & BaseDomainEntity

export abstract class AggregateRoot<T> extends Entity<DomainExtends<T>> {
  public static create: (props: any, identity: string) => Result<any>
  private _domainEvents: IDomainEventContract[] = []

  public get domainEvents(): IDomainEventContract[] {
    return this._domainEvents
  }

  protected addDomainEvent(domainEvent: IDomainEventContract): void {
    this._domainEvents.push(domainEvent)
    DomainEvents.markAggregateForDispatch(this)
    this.logDomainEventAdded(domainEvent)
  }

  public clearEvents(): void {
    this._domainEvents.splice(0, this._domainEvents.length)
  }

  private logDomainEventAdded(domainEvent: IDomainEventContract): void {
    const thisClass = Reflect.getPrototypeOf(this)
    const domainEventClass = Reflect.getPrototypeOf(domainEvent)
    if (!process.env.NO_CONSOLE_LOG) {
      Logger.log(
        `[Domain Event Created]: ${thisClass?.constructor.name} ==> ${domainEventClass?.constructor.name}`,
      )
    }
  }
}
