import { useMemo, useState } from 'react'
import EmiResults from './components/EmiResults'
import LoanForm, { type LoanValues } from './components/LoanForm'
import { calculateEmi } from './utils/calculateEmi'

const initialValues: LoanValues = {
  amount: '500000',
  annualRate: '10.5',
  tenureMonths: '60',
}

type LoanField = keyof LoanValues
type LoanErrors = Partial<Record<LoanField, string>>
type TouchedFields = Record<LoanField, boolean>

const initialTouched: TouchedFields = {
  amount: false,
  annualRate: false,
  tenureMonths: false,
}

function validateValues(values: LoanValues): LoanErrors {
  const errors: LoanErrors = {}
  const definitions: { field: LoanField; label: string; positive?: boolean; whole?: boolean }[] = [
    { field: 'amount', label: 'Loan amount', positive: true },
    { field: 'annualRate', label: 'Annual interest rate' },
    { field: 'tenureMonths', label: 'Loan tenure', positive: true, whole: true },
  ]

  for (const { field, label, positive, whole } of definitions) {
    const rawValue = values[field]
    const trimmedValue = rawValue.trim()
    if (!trimmedValue) {
      errors[field] = `${label} is required.`
      continue
    }

    const value = Number(trimmedValue)
    if (!Number.isFinite(value)) {
      errors[field] = `${label} must be a finite number.`
      continue
    }

    if (positive && value <= 0) {
      errors[field] = `${label} must be greater than zero.`
      continue
    }
    if (!positive && value < 0) {
      errors[field] = `${label} cannot be negative.`
      continue
    }
    if (whole && !Number.isSafeInteger(value)) {
      errors[field] = `${label} must be a positive whole number.`
    }
  }

  return errors
}

function App() {
  const [values, setValues] = useState<LoanValues>(initialValues)
  const [touched, setTouched] = useState<TouchedFields>(initialTouched)

  const { results, validationErrors } = useMemo(() => {
    const errors = validateValues(values)
    if (Object.keys(errors).length > 0) return { results: null, validationErrors: errors }

    const amount = Number(values.amount)
    const annualRate = Number(values.annualRate)
    const tenureMonths = Number(values.tenureMonths)

    try {
      const calculation = calculateEmi(amount, annualRate, tenureMonths)
      if (
        Object.values(calculation).every(Number.isFinite) &&
        calculation.emi > 0 &&
        calculation.totalPayment >= amount &&
        calculation.totalInterest >= 0
      ) {
        return { results: calculation, validationErrors: {} }
      }
    } catch {
      // Report unrepresentable calculations against the inputs that drive them.
    }

    return {
      results: null,
      validationErrors: {
        amount: 'This loan amount is too large to calculate. Try a smaller amount.',
        annualRate: 'This interest rate is too large to calculate. Try a smaller rate.',
        tenureMonths: 'This tenure is too large to calculate. Try a shorter tenure.',
      },
    }
  }, [values])

  const visibleErrors = Object.fromEntries(
    Object.entries(validationErrors).filter(([field]) => touched[field as LoanField]),
  ) as LoanErrors

  const updateValue = (field: LoanField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
  }

  const markTouched = (field: LoanField) => {
    setTouched((current) => ({ ...current, [field]: true }))
  }

  const reset = () => {
    setValues(initialValues)
    setTouched(initialTouched)
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#home" className="flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700" aria-label="Credit Samadhaan home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-800 text-lg font-bold text-white" aria-hidden="true">C</span>
            <span className="text-base font-semibold tracking-tight text-slate-900">Credit <span className="text-emerald-800">Samadhaan</span></span>
          </a>
          <span className="hidden rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800 sm:inline-flex">Loan planning tool</span>
        </div>
      </header>

      <main id="home" className="mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
        <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-11">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Plan with confidence</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Loan EMI Calculator</h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">Understand your monthly repayment and total loan cost before you make a decision.</p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
          <LoanForm
            values={values}
            errors={visibleErrors}
            onChange={updateValue}
            onBlur={markTouched}
            onReset={reset}
          />
          <EmiResults results={results} />
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-slate-500">The EMI shown is an estimate based on the loan amount, interest rate and tenure you enter. Actual terms may vary by lender.</p>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-5 text-center text-xs text-slate-500 sm:px-8">© Credit Samadhaan · Tools to make informed credit decisions</div>
      </footer>
    </div>
  )
}

export default App
