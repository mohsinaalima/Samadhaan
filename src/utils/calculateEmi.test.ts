import { describe, expect, it } from 'vitest'
import { calculateEmi } from './calculateEmi'

describe('calculateEmi', () => {
  it('calculates a standard reducing-balance loan', () => {
    const result = calculateEmi(500_000, 10.5, 60)

    expect(result.emi).toBeCloseTo(10_746.950189, 6)
    expect(result.totalInterest).toBeCloseTo(144_817.011344, 6)
    expect(result.totalPayment).toBeCloseTo(644_817.011344, 6)
  })

  it('calculates a zero-interest loan separately', () => {
    expect(calculateEmi(120_000, 0, 12)).toEqual({
      emi: 10_000,
      totalInterest: 0,
      totalPayment: 120_000,
    })
  })

  it('preserves accuracy for an extremely small positive interest rate', () => {
    const result = calculateEmi(500_000, 0.00000001, 60)

    expect(result.emi).toBeCloseTo(8_333.333335, 6)
    expect(result.totalInterest).toBeCloseTo(0.000127, 6)
    expect(result.totalPayment).toBeCloseTo(500_000.000127, 6)
  })

  it('returns zero totals for a zero principal', () => {
    expect(calculateEmi(0, 10.5, 60)).toEqual({
      emi: 0,
      totalInterest: 0,
      totalPayment: 0,
    })
  })

  it.each([
    [-1, 10.5, 60],
    [500_000, -1, 60],
    [500_000, 10.5, 0],
    [500_000, 10.5, -1],
    [500_000, 10.5, 1.5],
    [Number.NaN, 10.5, 60],
    [500_000, Number.POSITIVE_INFINITY, 60],
    [500_000, 10.5, Number.POSITIVE_INFINITY],
  ])('rejects invalid inputs %j', (principal, annualRate, tenureMonths) => {
    expect(() => calculateEmi(principal, annualRate, tenureMonths)).toThrow(RangeError)
  })

  it('rejects values that produce non-finite repayment calculations', () => {
    expect(() => calculateEmi(Number.MAX_VALUE, Number.MAX_VALUE, 60)).toThrow(RangeError)
  })
})
