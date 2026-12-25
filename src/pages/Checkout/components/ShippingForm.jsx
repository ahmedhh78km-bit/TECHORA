import { useId } from 'react'
import { cn } from '../../../utils/cn.js'

const COUNTRIES = [
  'Egypt',
  'United Arab Emirates',
  'Saudi Arabia',
  'Kuwait',
  'Qatar',
  'Bahrain',
  'Oman',
  'Jordan',
  'Other',
]

const inputClass = (hasError) =>
  cn(
    'h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-text transition-colors placeholder:text-text-secondary/60 focus:outline-none focus:ring-2',
    hasError
      ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
      : 'border-border focus:border-primary/50 focus:ring-primary/15'
  )

function Field({ label, required, error, children, hint, htmlFor }) {
  const errorId = htmlFor ? `${htmlFor}-error` : undefined
  const hintId = htmlFor ? `${htmlFor}-hint` : undefined
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-semibold text-text"
      >
        {label}
        {required && <span className="ml-0.5 text-primary" aria-hidden="true">*</span>}
        {!required && (
          <span className="ml-1.5 text-xs font-normal text-text-secondary">
            (optional)
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={hintId} className="mt-1 text-xs text-text-secondary">{hint}</p>
      )}
      {error && (
        <p id={errorId} className="mt-1 text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default function ShippingForm({ values, errors, onChange, onBlur }) {
  const id = useId()
  const field = (name) => ({
    id: `${id}-${name}`,
    name,
    value: values[name] ?? '',
    onChange: (e) => onChange(name, e.target.value),
    onBlur: () => onBlur?.(name),
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
  })

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="rounded-2xl border border-border bg-white p-5 sm:p-7"
    >
      <h2
        id={`${id}-heading`}
        className="text-lg font-extrabold tracking-tight text-text"
      >
        Shipping Information
      </h2>
      <p className="mt-1 text-xs text-text-secondary">
        Fields marked <span className="text-primary">*</span> are required.
        Your details stay in this browser — nothing is transmitted.
      </p>

      <div className="mt-5 space-y-6">
        <fieldset>
          <legend className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-text-secondary">
            Contact Details
          </legend>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Full Name" required error={errors.fullName} htmlFor={`${id}-fullName`}>
              <input
                {...field('fullName')}
                type="text"
                autoComplete="name"
                placeholder="e.g. Ahmed Hassan"
                className={inputClass(errors.fullName)}
              />
            </Field>

            <Field label="Email Address" required error={errors.email} htmlFor={`${id}-email`}>
              <input
                {...field('email')}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass(errors.email)}
              />
            </Field>

            <Field label="Phone Number" required error={errors.phone} hint="Any international format works." htmlFor={`${id}-phone`}>
              <input
                {...field('phone')}
                type="tel"
                autoComplete="tel"
                placeholder="+20 100 000 0000"
                className={inputClass(errors.phone)}
              />
            </Field>
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-text-secondary">
            Delivery Address
          </legend>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Country" required error={errors.country} htmlFor={`${id}-country`}>
              <select
                {...field('country')}
                className={cn(inputClass(errors.country), 'cursor-pointer appearance-none')}
              >
                <option value="">Select country…</option>
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="City" required error={errors.city} htmlFor={`${id}-city`}>
              <input
                {...field('city')}
                type="text"
                autoComplete="address-level2"
                placeholder="e.g. Cairo"
                className={inputClass(errors.city)}
              />
            </Field>

            <Field label="Area / District" required error={errors.area} htmlFor={`${id}-area`}>
              <input
                {...field('area')}
                type="text"
                placeholder="e.g. New Cairo"
                className={inputClass(errors.area)}
              />
            </Field>

            <Field label="Street Address" required error={errors.street} htmlFor={`${id}-street`}>
              <input
                {...field('street')}
                type="text"
                autoComplete="street-address"
                placeholder="e.g. Street 25, Sector"
                className={inputClass(errors.street)}
              />
            </Field>

            <Field label="Building Number" required error={errors.building} htmlFor={`${id}-building`}>
              <input
                {...field('building')}
                type="text"
                inputMode="numeric"
                placeholder="e.g. 12"
                className={inputClass(errors.building)}
              />
            </Field>

            <Field label="Apartment / Floor" error={errors.apartment} htmlFor={`${id}-apartment`}>
              <input
                {...field('apartment')}
                type="text"
                placeholder="e.g. Apt 4B, Floor 2"
                className={inputClass(errors.apartment)}
              />
            </Field>
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-text-secondary">
            Delivery Notes
          </legend>
          <Field label="Additional Delivery Notes" error={errors.notes} htmlFor={`${id}-notes`}>
            <input
              {...field('notes')}
              type="text"
              placeholder="Delivery instructions (optional)"
              className={inputClass(errors.notes)}
            />
          </Field>
        </fieldset>
      </div>
    </section>
  )
}
