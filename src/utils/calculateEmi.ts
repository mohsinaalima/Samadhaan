export interface EmiCalculation {
  emi: number
  totalInterest: number
  totalPayment: number
}

/** Calculate the monthly EMI and repayment totals for a loan. */
export function calculateEmi(
  principal: number,
  annualRate: number,
  tenureMonths: number,
): EmiCalculation {
  if (!Number.isFinite(principal) || principal < 0) {
    throw new RangeError('Principal must be a finite, non-negative number.')
  }

  if (!Number.isFinite(annualRate) || annualRate < 0) {
    throw new RangeError('Annual rate must be a finite, non-negative number.')
  }

  if (
    !Number.isFinite(tenureMonths) ||
    tenureMonths <= 0 ||
    !Number.isInteger(tenureMonths)
  ) {
    throw new RangeError('Tenure must be a finite, positive whole number of months.')
  }

  let emi: number
  if (annualRate === 0) {
    emi = principal / tenureMonths
  } else {
    const monthlyRate = annualRate / 1200
    const exponent = tenureMonths * Math.log1p(monthlyRate)
    const denominator = -Math.expm1(-exponent)

    if (
      !Number.isFinite(monthlyRate) ||
      monthlyRate <= 0 ||
      !Number.isFinite(exponent) ||
      !Number.isFinite(denominator) ||
      denominator <= 0
    ) {
      throw new RangeError('The loan values cannot produce a finite EMI calculation.')
    }

    emi = (principal * monthlyRate) / denominator
  }

  const totalPayment = emi * tenureMonths
  const totalInterest = totalPayment - principal

  if (
    !Number.isFinite(emi) ||
    !Number.isFinite(totalPayment) ||
    !Number.isFinite(totalInterest) ||
    emi < 0 ||
    totalPayment < principal ||
    totalInterest < 0
  ) {
    throw new RangeError('The loan values cannot produce finite, valid repayment totals.')
  }

  return { emi, totalInterest, totalPayment }
}
