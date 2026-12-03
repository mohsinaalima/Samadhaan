import { useMemo, useState } from 'react'
import EmiResults from './components/EmiResults'
import LoanForm, { type LoanValues } from './components/LoanForm'
import { calculateEmi } from './utils/calculateEmi'

const initialValues: LoanValues = {
  amount: '500000',
  annualRate: '10.5',
  tenureMonths: '60',
}

function App() {
  const [values, setValues] = useState<LoanValues>(initialValues)

  const results = useMemo(() => {
    const amount = Number(values.amount)
    const annualRate = Number(values.annualRate)
    const tenureMonths = Number(values.tenureMonths)

    if (
      values.amount.trim() === '' ||
      values.annualRate.trim() === '' ||
      values.tenureMonths.trim() === '' ||
      !Number.isFinite(amount) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(tenureMonths) ||
      amount < 0 ||
      annualRate < 0 ||
      tenureMonths <= 0 ||
      !Number.isInteger(tenureMonths)
    ) {
      return null
    }

    return calculateEmi(amount, annualRate, tenureMonths)
  }, [values])

  const updateValue = (field: keyof LoanValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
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
          <LoanForm values={values} onChange={updateValue} onReset={() => setValues(initialValues)} />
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
