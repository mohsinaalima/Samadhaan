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
  type: 'number'
  placeholder: string
  suffix: string
  step: string
}[] = [
  { name: 'amount', label: 'Loan amount', type: 'number', placeholder: 'e.g. 5,00,000', suffix: '₹', step: '1000' },
  { name: 'annualRate', label: 'Annual interest rate', type: 'number', placeholder: 'e.g. 10.5', suffix: '% p.a.', step: '0.01' },
  { name: 'tenureMonths', label: 'Loan tenure', type: 'number', placeholder: 'e.g. 60', suffix: 'months', step: '1' },
]

function LoanForm({ values, errors, onChange, onBlur, onReset }: LoanFormProps) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="loan-details-heading">
      <div className="mb-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">Your loan details</p>
        <h2 id="loan-details-heading" className="text-xl font-semibold tracking-tight text-slate-900">Tell us what you need</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">Adjust the values below to see your estimated monthly repayment.</p>
      </div>

      <div className="space-y-5">
        {fields.map((field) => {
          const inputId = `loan-${field.name}`
          const errorId = `${inputId}-error`
          const error = errors[field.name]
          return (
            <div key={field.name}>
              <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-slate-700">{field.label}</label>
              <div className={`flex h-12 items-center overflow-hidden rounded-lg border bg-white transition focus-within:ring-2 ${error ? 'border-red-500 focus-within:border-red-600 focus-within:ring-red-600/15' : 'border-slate-300 focus-within:border-emerald-600 focus-within:ring-emerald-600/15'}`}>
                <input
                  id={inputId}
                  name={field.name}
                  type={field.type}
                  inputMode="decimal"
                  step={field.step}
                  min="0"
                  value={values[field.name]}
                  onChange={(event) => onChange(field.name, event.target.value)}
                  onBlur={() => onBlur(field.name)}
                  placeholder={field.placeholder}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? errorId : undefined}
                  className="h-full min-w-0 flex-1 bg-transparent px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
                <span className="px-4 text-xs font-medium text-slate-500" aria-hidden="true">{field.suffix}</span>
              </div>
              {error && <p id={errorId} className="mt-1.5 text-sm text-red-700" role="alert">{error}</p>}
            </div>
          )
        })}
      </div>

      <div className="mt-7 flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-slate-500">Your estimate is for planning purposes.</p>
        <button type="button" onClick={onReset} className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
          Reset values
        </button>
      </div>
    </section>
  )
}

export default LoanForm
