import { type IDomainEventContract } from '@shared/domain/contracts'
import { AggregateRoot, BaseDomainEntity } from '@shared/domain/core'

// Definimos uma entidade de exemplo que estende a classe BaseDomainEntity
class TestEntity extends BaseDomainEntity {
  constructor(
    public name: string,
    createdAt?: Date,
    updatedAt?: Date,
    isDeleted?: boolean,
    deletedAt?: Date | null,
  ) {
    super(createdAt, updatedAt, isDeleted, deletedAt)
  }
}

// Definimos uma classe de exemplo que estende a classe AggregateRoot
class TestAggregateRoot extends AggregateRoot<TestEntity> {
  constructor(props: TestEntity, id: string) {
    super(props, id)
  }

  public get value() {
    return this.props
  }

  public callAddDomainEvent(domainEvent: IDomainEventContract): void {
    this.addDomainEvent(domainEvent)
  }
}

describe('AggregateRoot', () => {
  describe('constructor', () => {
    it('should create an AggregateRoot instance', () => {
      const entity = new TestEntity('test')
      const id = 'MDM'
      const aggregateRoot = new TestAggregateRoot(entity, id)

      expect(aggregateRoot).toBeInstanceOf(AggregateRoot)
      expect(aggregateRoot.value).toEqual(entity)
      expect(aggregateRoot.id).toEqual(id)
      expect(aggregateRoot.domainEvents).toHaveLength(0)
    })
  })

  describe('addDomainEvent', () => {
    it('should add a domain event to the aggregate root', () => {
      const entity = new TestEntity('test')
      const id = 'MDM'
      const aggregateRoot = new TestAggregateRoot(entity, id)

      const domainEvent: IDomainEventContract = {
        dateTimeOccurred: new Date(),
        getAggregateId: () => id,
      }

      aggregateRoot.callAddDomainEvent(domainEvent)

      expect(aggregateRoot.domainEvents).toHaveLength(1)
      expect(aggregateRoot.domainEvents[0]).toEqual(domainEvent)
    })
  })

  describe('clearEvents', () => {
    it('should clear all domain events from the aggregate root', () => {
      const entity = new TestEntity('test')
      const id = 'MDM'
      const aggregateRoot = new TestAggregateRoot(entity, id)

      const domainEvent: IDomainEventContract = {
        dateTimeOccurred: new Date(),
        getAggregateId: () => id,
      }

      aggregateRoot.callAddDomainEvent(domainEvent)
      aggregateRoot.clearEvents()

      expect(aggregateRoot.domainEvents).toHaveLength(0)
    })
  })

  describe('equals', () => {
    it('should return true if two aggregate roots have the same ID', () => {
      const entity1 = new TestEntity('test1')
      const entity2 = new TestEntity('test2')
      const id = 'MDM'

      const aggregateRoot1 = new TestAggregateRoot(entity1, id)
      const aggregateRoot2 = new TestAggregateRoot(entity2, id)

      expect(aggregateRoot1.equals(aggregateRoot2.id)).toBe(true)
    })

    it('should return false if two aggregate roots have different IDs', () => {
      const entity1 = new TestEntity('test1')
      const entity2 = new TestEntity('test2')

      const aggregateRoot1 = new TestAggregateRoot(entity1, '1')
      const aggregateRoot2 = new TestAggregateRoot(entity2, '2')

      expect(aggregateRoot1.equals(aggregateRoot2.id)).toBe(false)
    })
  })
})
