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
    const growthFactor = (1 + monthlyRate) ** tenureMonths
    emi = (principal * monthlyRate * growthFactor) / (growthFactor - 1)
  }

  const totalPayment = emi * tenureMonths
  const totalInterest = totalPayment - principal

  return { emi, totalInterest, totalPayment }
}
