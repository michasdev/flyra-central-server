import { Identifier } from '@shared/domain/core'

describe('Identifier', () => {
  describe('equals', () => {
    it('should return true when comparing two identifiers with the same value', () => {
      const id1 = new Identifier('abc')
      const id2 = new Identifier('abc')
      expect(id1.equals(id2)).toBe(true)
    })

    it('should return false when comparing an identifier with a null or undefined value', () => {
      const id1 = new Identifier('abc')
      expect(id1.equals(null as any)).toBe(false)
      expect(id1.equals(undefined)).toBe(false)
    })

    it('should return false when comparing an identifier with a different type of object', () => {
      const id1 = new Identifier('abc')
      const id2 = { toValue: () => 'abc' }
      expect(id1.equals(id2 as any)).toBe(false)
    })

    it('should return false when comparing two identifiers with different values', () => {
      const id1 = new Identifier('abc')
      const id2 = new Identifier('def')
      expect(id1.equals(id2)).toBe(false)
    })
  })

  describe('toString', () => {
    it('should return a string representation of the identifier\'s value', () => {
      const id = new Identifier('abc')
      expect(id.toString()).toBe('abc')
    })
  })

  describe('toValue', () => {
    it('should return the identifier\'s value', () => {
      const id = new Identifier('abc')
      expect(id.toValue()).toBe('abc')
    })
  })
})
