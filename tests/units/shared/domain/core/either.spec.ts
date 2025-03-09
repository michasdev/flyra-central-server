import { left, Left, right, Right } from '@shared/domain/core'

describe('Either', () => {
  describe('Left', () => {
    it('Should create a Left with the given value and status', () => {
      const l = new Left('error', 400)
      expect(l.value).toBe('error')
      expect(l.status).toBe(400)
    })

    it('Should default status to 500', () => {
      const l = new Left('error')
      expect(l.status).toBe(500)
    })

    it('Should return true for isLeft and false for isRight', () => {
      const l = new Left('error')
      expect(l.isLeft()).toBe(true)
      expect(l.isRight()).toBe(false)
    })
  })

  describe('Right', () => {
    it('Should create a Right with the given value and status', () => {
      const r = new Right('success', 201)
      expect(r.value).toBe('success')
      expect(r.status).toBe(201)
    })

    it('Should default status to 200', () => {
      const r = new Right('success')
      expect(r.status).toBe(200)
    })

    it('Should return false for isLeft and true for isRight', () => {
      const r = new Right('success')
      expect(r.isLeft()).toBe(false)
      expect(r.isRight()).toBe(true)
    })
  })

  describe('left', () => {
    it('Should create a Left with the given value and status', () => {
      const l = left('error', 400)
      expect(l.value).toBe('error')
      expect(l.status).toBe(400)
      expect(l.isLeft()).toBe(true)
    })
  })

  describe('right', () => {
    it('Should create a Right with the given value and status', () => {
      const r = right('success', 201)
      expect(r.value).toBe('success')
      expect(r.status).toBe(201)
      expect(r.isRight()).toBe(true)
    })
  })
})
