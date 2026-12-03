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
    <div className="min-h-screen bg-[#f5f8f6] font-sans text-slate-900 antialiased">
      <header className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
          <a href="#home" className="flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700" aria-label="Credit Samadhaan home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-950 text-white shadow-sm" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 19.5h15M6.5 17V11m5.5 6V5m5.5 12v-8" />
                <path d="m5.5 8 5.9-4 6 3.2 2.1-1.3" />
              </svg>
            </span>
            <span>
              <span className="block text-[15px] font-semibold tracking-tight text-slate-950">Credit Samadhaan</span>
              <span className="mt-0.5 block text-[11px] font-medium tracking-wide text-slate-500">FINANCIAL WELLNESS</span>
            </span>
          </a>
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 sm:px-3.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
            EMI calculator
          </span>
        </div>
      </header>

      <main id="home" className="mx-auto max-w-7xl px-5 pb-10 pt-9 sm:px-8 sm:pb-14 sm:pt-12 lg:px-10">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.17em] text-emerald-800">A clearer way to plan</p>
            <h1 className="text-[2rem] font-semibold leading-tight tracking-[-0.035em] text-slate-950 sm:text-4xl">Plan your loan. <span className="text-emerald-800">Know your EMI.</span></h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">Calculate your monthly repayments and understand the total cost of your loan before you commit.</p>
          </div>
          <div className="flex items-center gap-2.5 text-sm text-slate-500 sm:mb-1">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-900" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 2.5v15M14 5.5h-5a2.5 2.5 0 0 0 0 5h2a2.5 2.5 0 0 1 0 5h-5" />
              </svg>
            </span>
            <span>Estimate your repayment in seconds</span>
          </div>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[1.06fr_0.94fr] lg:gap-6 xl:gap-7">
          <LoanForm
            values={values}
            errors={visibleErrors}
            onChange={updateValue}
            onBlur={markTouched}
            onReset={reset}
          />
          <EmiResults results={results} principal={results ? Number(values.amount) : null} />
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-5 text-slate-500">This estimate is for planning purposes only and is not a loan offer. Your lender will confirm the final terms.</p>
      </main>

      <footer className="border-t border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-5 text-center text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <span>© Credit Samadhaan</span>
          <span>Tools to make informed credit decisions</span>
        </div>
      </footer>
    </div>
  )
}

export default App
