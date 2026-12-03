import type { EmiCalculation } from '../utils/calculateEmi'

interface EmiResultsProps {
  results: EmiCalculation | null
  principal: number | null
}

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

function EmiResults({ results, principal }: EmiResultsProps) {
  const formatted = (value: number | null | undefined) => value == null ? '—' : inr.format(value)
  const principalShare = results && results.totalPayment > 0 && principal !== null
    ? (principal / results.totalPayment) * 100
    : 0
  const breakdownLabel = results && principal !== null
    ? `Principal ${formatted(principal)}, interest ${formatted(results.totalInterest)}`
    : 'Repayment breakdown available when all loan details are valid.'

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_14px_40px_-30px_rgba(15,23,42,0.35)]" aria-labelledby="emi-results-heading" aria-live="polite">
      <div className="flex items-center justify-between gap-3 px-5 pb-4 pt-5 sm:px-7 sm:pt-6 lg:px-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-emerald-800">02 <span className="mx-1 text-slate-300">/</span> Your estimate</p>
          <h2 id="emi-results-heading" className="mt-1 text-lg font-semibold tracking-tight text-slate-950">Repayment overview</h2>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-800 sm:px-3">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
          Live estimate
        </span>
      </div>

      <div className="mx-4 rounded-xl bg-emerald-950 px-5 py-5 text-white sm:mx-6 sm:px-6 sm:py-6 lg:mx-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-200">Monthly EMI</p>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-[2.15rem] font-semibold leading-none tracking-[-0.045em] tabular-nums sm:text-[2.65rem]">{formatted(results?.emi)}</span>
          <span className="text-sm font-medium text-emerald-100">per month</span>
        </p>
        <p className="mt-3 text-xs leading-5 text-emerald-100/90">{results ? 'Your estimated monthly repayment based on the loan details entered.' : 'Enter valid loan details to view your estimate.'}</p>
      </div>

      <div className="px-5 pb-5 pt-4 sm:px-7 sm:pb-6 lg:px-8">
        <dl className="divide-y divide-slate-100">
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="flex items-center gap-2.5 text-[13px] text-slate-600">
              <span className="h-2 w-2 rounded-sm bg-slate-400" aria-hidden="true" />
              Principal amount
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-slate-800">{formatted(principal)}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="flex items-center gap-2.5 text-[13px] text-slate-600">
              <span className="h-2 w-2 rounded-sm bg-emerald-500" aria-hidden="true" />
              Total interest
            </dt>
            <dd className="text-sm font-semibold tabular-nums text-slate-800">{formatted(results?.totalInterest)}</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3.5">
            <dt className="text-[13px] font-semibold text-slate-800">Total payment</dt>
            <dd className="text-[15px] font-semibold tabular-nums text-emerald-900">{formatted(results?.totalPayment)}</dd>
          </div>
        </dl>

        {results && principal !== null ? (
          <div className="mt-1" role="img" aria-label={breakdownLabel}>
            <div className="flex h-2 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
              <span className="h-full bg-slate-400 transition-[width] duration-200" style={{ width: `${principalShare}%` }} />
              <span className="h-full flex-1 bg-emerald-500 transition-[width] duration-200" />
            </div>
            <div className="mt-2 flex justify-between text-[10px] font-medium text-slate-500" aria-hidden="true">
              <span>Principal</span>
              <span>Interest</span>
            </div>
          </div>
        ) : (
          <p className="mt-2 text-xs text-slate-500">A repayment breakdown will appear when all details are valid.</p>
        )}

        <div className="mt-4 flex gap-2.5 rounded-lg border border-slate-200/80 bg-slate-50 px-3.5 py-3">
          <svg viewBox="0 0 20 20" fill="none" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-800" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="7.5" /><path d="M10 9v4m0-6h.01" /></svg>
          <p className="text-xs leading-[1.55] text-slate-600">This estimate is for illustration and does not include fees or other charges. Your lender will confirm the final repayment schedule.</p>
        </div>
      </div>
    </section>
  )
}

export default EmiResults
