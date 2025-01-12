import { Result } from '@shared/domain/core'

describe('Result', () => {
  it('should create a successful result with a value', () => {
    const result = Result.ok<number>(42)
    expect(result.isSuccess).toBe(true)
    expect(result.isFailure).toBe(false)
    expect(result.getResult()).toBe(42)
    expect(result.error).toBeNull()
  })

  it('should create a failing result with an error message', () => {
    const result = Result.fail<number>('Something went wrong')
    expect(result.isSuccess).toBe(false)
    expect(result.isFailure).toBe(true)
    expect(result.getResult).toThrow()
    expect(result.error).toBe('Something went wrong')
  })

  it('should return a successful result if all results are successful', () => {
    const result1 = Result.ok<number>(1)
    const result2 = Result.ok<number>(2)
    const result3 = Result.ok<number>(3)
    const combinedResult = Result.combine([result1, result2, result3])
    expect(combinedResult.isSuccess).toBe(true)
    expect(combinedResult.isFailure).toBe(false)
    expect(combinedResult.getResult()).toBeUndefined()
    expect(combinedResult.error).toBeNull()
  })

  it('should return the first failing result', () => {
    const result1 = Result.ok<number>(1)
    const result2 = Result.fail<number>('Something went wrong')
    const result3 = Result.ok<number>(3)
    const combinedResult = Result.combine([result1, result2, result3])
    expect(combinedResult.isSuccess).toBe(false)
    expect(combinedResult.isFailure).toBe(true)
    expect(combinedResult.getResult).toThrow()
    expect(combinedResult.error).toBe('Something went wrong')
  })
})
