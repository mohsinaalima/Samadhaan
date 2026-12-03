export interface LoanValues {
  amount: string
  annualRate: string
  tenureMonths: string
}

interface LoanFormProps {
  values: LoanValues
  errors: Partial<Record<keyof LoanValues, string>>
  onChange: (field: keyof LoanValues, value: string) => void
  onBlur: (field: keyof LoanValues) => void
  onReset: () => void
}

const fields: {
  name: keyof LoanValues
  label: string
  placeholder: string
  suffix: string
  step: string
  icon: 'wallet' | 'rate' | 'tenure'
  hint: string
}[] = [
  { name: 'amount', label: 'Loan amount (₹)', placeholder: 'e.g. 5,00,000', suffix: 'INR', step: '1000', icon: 'wallet', hint: 'Enter the amount you plan to borrow.' },
  { name: 'annualRate', label: 'Annual interest rate', placeholder: 'e.g. 10.5', suffix: '% p.a.', step: '0.01', icon: 'rate', hint: 'Use the annual rate offered by your lender.' },
  { name: 'tenureMonths', label: 'Loan tenure', placeholder: 'e.g. 60', suffix: 'months', step: '1', icon: 'tenure', hint: 'Enter the repayment period in months.' },
]

function FieldIcon({ name }: { name: (typeof fields)[number]['icon'] }) {
  const common = {
    className: 'h-[18px] w-[18px]',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  }

  if (name === 'wallet') {
    return <svg {...common}><path d="M4 7.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2h13" /><path d="M16 12h4M16 12a1.5 1.5 0 1 0 0 3h4v-3h-4Z" /></svg>
  }

  if (name === 'rate') {
    return <svg {...common}><path d="m19 5-14 14" /><circle cx="7" cy="7" r="2.5" /><circle cx="17" cy="17" r="2.5" /></svg>
  }

  return <svg {...common}><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M8 3v4m8-4v4M4 10h16m-10 4h4m-4 3h4" /></svg>
}

function LoanForm({ values, errors, onChange, onBlur, onReset }: LoanFormProps) {
  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(15,23,42,0.35)] sm:p-7 lg:p-8" aria-labelledby="loan-details-heading">
      <div className="mb-7 flex items-start gap-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800" aria-hidden="true">
          <svg viewBox="0 0 20 20" fill="none" className="h-[18px] w-[18px]" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3.5 6.5h13v10h-13zM6 6.5V4h8v2.5M6.5 10h7m-7 3h4" />
          </svg>
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-emerald-800">01 <span className="mx-1 text-slate-300">/</span> Loan details</p>
          <h2 id="loan-details-heading" className="mt-1 text-lg font-semibold tracking-tight text-slate-950">Shape your estimate</h2>
          <p className="mt-1.5 text-sm leading-5 text-slate-500">Enter a few details to see your monthly commitment.</p>
        </div>
      </div>

      <div className="space-y-5">
        {fields.map((field) => {
          const inputId = `loan-${field.name}`
          const errorId = `${inputId}-error`
          const hintId = `${inputId}-hint`
          const error = errors[field.name]
          return (
            <div key={field.name}>
              <label htmlFor={inputId} className="mb-2 block text-[13px] font-semibold text-slate-700">{field.label}</label>
              <div className={`group flex h-[54px] items-center rounded-xl border bg-white transition duration-200 focus-within:ring-4 ${error ? 'border-rose-400 focus-within:border-rose-500 focus-within:ring-rose-100' : 'border-slate-300 hover:border-slate-400 focus-within:border-emerald-700 focus-within:ring-emerald-700/10'}`}>
                <span className={`ml-3.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${error ? 'bg-rose-50 text-rose-700' : 'bg-slate-50 text-slate-500 group-focus-within:bg-emerald-50 group-focus-within:text-emerald-800'}`} aria-hidden="true">
                  <FieldIcon name={field.icon} />
                </span>
                <input
                  id={inputId}
                  name={field.name}
                  type="number"
                  inputMode="decimal"
                  step={field.step}
                  min="0"
                  value={values[field.name]}
                  onChange={(event) => onChange(field.name, event.target.value)}
                  onBlur={() => onBlur(field.name)}
                  placeholder={field.placeholder}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? `${hintId} ${errorId}` : hintId}
                  className="h-full min-w-0 flex-1 bg-transparent px-3 text-[15px] font-medium text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
                />
                <span className="mr-3.5 shrink-0 border-l border-slate-200 pl-3 text-[11px] font-semibold tracking-wide text-slate-500" aria-hidden="true">{field.suffix}</span>
              </div>
              <p id={hintId} className="mt-1.5 text-xs leading-4 text-slate-500">{field.hint}</p>
              {error && <p id={errorId} className="mt-1.5 flex items-start gap-1.5 text-xs font-medium leading-5 text-rose-700" role="alert"><span aria-hidden="true">!</span>{error}</p>}
            </div>
          )
        })}
      </div>

      <div className="mt-7 flex flex-col-reverse gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[230px] text-xs leading-5 text-slate-500">Your details stay in this calculator and help create an estimate.</p>
        <button type="button" onClick={onReset} className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg px-3 text-sm font-semibold text-slate-600 transition duration-200 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:self-auto">
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 8a6.5 6.5 0 1 1-.3 3M4 4v4h4" /></svg>
          Reset values
        </button>
      </div>
    </section>
  )
}

export default LoanForm
