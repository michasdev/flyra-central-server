import { BaseDomainEntity } from '@shared/domain/core'

class TestEntity extends BaseDomainEntity {
  constructor (
    createdAt?: Date,
    updatedAt?: Date,
    isDeleted?: boolean,
    deletedAt?: Date | null
  ) {
    super(createdAt, updatedAt, isDeleted, deletedAt)
  }
}

describe('BaseDomainEntity', () => {
  it('should set default values when no parameters are passed', () => {
    const entity = new TestEntity()

    expect(entity.createdAt).toBeDefined()
    expect(entity.updatedAt).toBeDefined()
    expect(entity.isDeleted).toBe(false)
    expect(entity.deletedAt).toBe(null)
  })

  it('should set values based on constructor parameters', () => {
    const now = new Date()
    const deletedAt = new Date('2022-03-19T12:00:00Z')
    const entity = new TestEntity(now, now, true, deletedAt)
    expect(entity.createdAt).toBe(now)
    expect(entity.updatedAt).toBe(now)
    expect(entity.isDeleted).toBe(true)
    expect(entity.deletedAt).toBe(deletedAt)
  })

  it('should set deletedAt to null when isDeleted is false', () => {
    const entity = new TestEntity(undefined, undefined, false, new Date())
    expect(entity.deletedAt).toBe(null)
  })
})
