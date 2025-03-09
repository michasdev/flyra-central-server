import { ValueObject } from '@shared/domain/core'

describe('ValueObject', () => {
  interface TestValueObjectProps {
    prop1: string
    prop2?: number
  }

  class TestValueObject extends ValueObject<TestValueObjectProps> {
    public constructor (
      props: TestValueObjectProps
    ) {
      super(props)
    }

    public get value (): TestValueObjectProps { return this.props }
  }

  it('should create a new value object', () => {
    const props = { prop1: 'test' }
    const valueObject = new TestValueObject(props)
    expect(valueObject.value).toEqual(props)
  })

  it('should compare two value objects for equality', () => {
    const props1 = { prop1: 'test', prop2: 123 }
    const props2 = { prop1: 'test', prop2: 123 }
    const valueObject1 = new TestValueObject(props1)
    const valueObject2 = new TestValueObject(props2)
    const valueObject3 = new TestValueObject({ prop1: 'test', prop2: 456 })

    expect(valueObject1.equals(valueObject2)).toBe(true)
    expect(valueObject2.equals(valueObject1)).toBe(true)
    expect(valueObject1.equals(valueObject3)).toBe(false)
    expect(valueObject1.equals(null as any)).toBe(false)
    expect(valueObject1.equals(undefined)).toBe(false)
    expect(valueObject1.equals({} as any)).toBe(false)
  })
})
