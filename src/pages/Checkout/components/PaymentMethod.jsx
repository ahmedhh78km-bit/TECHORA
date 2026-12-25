import { Banknote, CreditCard } from 'lucide-react'
import { cn } from '../../../utils/cn.js'

const METHODS = [
  {
    id: 'cod',
    label: 'Cash on Delivery',
    description: 'Pay in cash when your order arrives.',
    icon: Banknote,
  },
  {
    id: 'demo-card',
    label: 'Demo Card Payment',
    description: 'Simulated card payment — no real charge is made.',
    icon: CreditCard,
  },
]

export default function PaymentMethod({ value, onChange }) {
  return (
    <fieldset className="rounded-2xl border border-border bg-white p-5 sm:p-7">
      <legend className="px-1 text-lg font-extrabold tracking-tight text-text">
        Payment Method
      </legend>
      <p className="mt-1 text-xs text-text-secondary">
        Demo checkout — no real payment is processed.
      </p>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {METHODS.map(({ id, label, description, icon: Icon }) => {
          const selected = value === id
          return (
            <label
              key={id}
              className={cn(
                'flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all',
                selected
                  ? 'border-primary bg-light-blue/60 ring-2 ring-primary/15'
                  : 'border-border bg-white hover:border-primary/40'
              )}
            >
              <input
                type="radio"
                name="payment-method"
                value={id}
                checked={selected}
                onChange={() => onChange(id)}
                className="mt-0.5 h-4 w-4 accent-primary"
              />
              <span className="min-w-0">
                <span className="flex items-center gap-2 text-sm font-bold text-text">
                  <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {label}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-text-secondary">
                  {description}
                </span>
              </span>
            </label>
          )
        })}
      </div>

      {value === 'demo-card' && (
        <p className="mt-3 rounded-xl bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-700">
          Demo mode — card details are never requested and no payment is
          processed.
        </p>
      )}
    </fieldset>
  )
}
