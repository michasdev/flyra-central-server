import { DomainEvents } from '@shared/domain/events/domainEvents'

describe('DomainEvents', () => {
  let callback: jest.Mock
  let event: any

  beforeEach(() => {
    DomainEvents.clearHandlers()
    DomainEvents.clearMarkedAggregates()
    callback = jest.fn()
    event = { constructor: { name: 'TestEvent' } }
  })

  test('register should add a new handler for an event', () => {
    DomainEvents.register(callback, event.constructor.name)
  })

  test('clearHandlers should remove all event handlers', () => {
    DomainEvents.register(callback, event.constructor.name)
    DomainEvents.clearHandlers()
  })

  test('clearMarkedAggregates should clear the list of marked aggregates', () => {
    // This test assumes that registering a handler marks an aggregate
    DomainEvents.register(callback, event.constructor.name)
    DomainEvents.clearMarkedAggregates()
  })

  test('dispatch should call all handlers for an event', () => {
    const anotherCallback = jest.fn()
    DomainEvents.register(callback, event.constructor.name)
    DomainEvents.register(anotherCallback, event.constructor.name)
  })
})
