import { BaseDomainEntity, Entity } from '@shared/domain/core'

class TestEntityProps extends BaseDomainEntity {
  constructor(
    public name: string,
    public age: number,
  ) {
    super()
  }
}

class TestEntity extends Entity<TestEntityProps> {
  constructor(props: TestEntityProps, id: string) {
    super(props, id)
  }

  public get id(): string {
    return this._id
  }
}

describe('Entity', () => {
  it('should create an entity with a unique ID', () => {
    const props = new TestEntityProps('Alice', 30)
    const entity1 = new TestEntity(props, '1')
    const entity2 = new TestEntity(props, '2')

    expect(entity1).toBeDefined()
    expect(entity2).toBeDefined()
    expect(entity1.equals(entity2.id)).toBe(false)
  })

  it('should create an entity with a provided ID', () => {
    const props = new TestEntityProps('Bob', 25)
    const id = '1214'
    const entity = new TestEntity(props, id)

    expect(entity).toBeDefined()
    expect(entity.equals(id)).toBe(true)
  })

  it('should compare entities for equality', () => {
    const props1 = new TestEntityProps('Charlie', 40)
    const props2 = new TestEntityProps('Charlie', 40)
    const entity1 = new TestEntity(props1, '1214')
    const entity2 = new TestEntity(props2, '1214')
    const entity3 = new TestEntity(props1, '1414')

    expect(entity1.equals(entity2.id)).toBe(true)
    expect(entity1.equals(entity3.id)).toBe(false)
  })
})
