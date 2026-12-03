import type { EmiCalculation } from '../utils/calculateEmi'

interface EmiResultsProps {
  results: EmiCalculation | null
}

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function EmiResults({ results }: EmiResultsProps) {
  const formatted = (value: number | undefined) => value === undefined ? '—' : inr.format(value)

  return (
    <section className="overflow-hidden rounded-2xl border border-emerald-900/10 bg-white shadow-sm" aria-labelledby="emi-results-heading" aria-live="polite">
      <div className="bg-emerald-950 px-6 py-7 text-white sm:px-8 sm:py-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">Your estimated repayment</p>
        <h2 id="emi-results-heading" className="text-sm font-medium text-emerald-50">Monthly EMI</h2>
        <p className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">{formatted(results?.emi)}<span className="ml-2 text-base font-medium text-emerald-100">/ month</span></p>
        <p className="mt-3 text-sm text-emerald-100">A clear view of your monthly commitment.</p>
      </div>

      <dl className="divide-y divide-slate-100 px-6 sm:px-8">
        <div className="flex items-center justify-between gap-4 py-5">
          <dt className="text-sm text-slate-600">Total interest</dt>
          <dd className="text-sm font-semibold tabular-nums text-slate-900">{formatted(results?.totalInterest)}</dd>
        </div>
        <div className="flex items-center justify-between gap-4 py-5">
          <dt className="text-sm text-slate-600">Total payment</dt>
          <dd className="text-sm font-semibold tabular-nums text-slate-900">{formatted(results?.totalPayment)}</dd>
        </div>
      </dl>

      <div className="mx-6 mb-6 rounded-lg bg-emerald-50 px-4 py-3 sm:mx-8 sm:mb-8">
        <p className="text-xs leading-5 text-emerald-900">This estimate does not include fees or other charges. Your lender will confirm the final repayment schedule.</p>
      </div>
    </section>
  )
}

export default EmiResults
