export const INITIAL_SHIPPING = {
  fullName: '',
  email: '',
  phone: '',
  country: '',
  city: '',
  area: '',
  street: '',
  building: '',
  apartment: '',
  notes: '',
}

const REQUIRED_FIELDS = [
  'fullName',
  'email',
  'phone',
  'country',
  'city',
  'area',
  'street',
  'building',
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateShipping(values) {
  const errors = {}

  for (const field of REQUIRED_FIELDS) {
    if (!String(values[field] ?? '').trim()) {
      errors[field] = 'This field is required.'
    }
  }

  const email = String(values.email ?? '').trim()
  if (email && !EMAIL_RE.test(email)) {
    errors.email = 'Enter a valid email address.'
  }

  const phoneDigits = String(values.phone ?? '').replace(/\D/g, '')
  if (values.phone && (phoneDigits.length < 7 || phoneDigits.length > 15)) {
    errors.phone = 'Enter a valid phone number (7–15 digits).'
  }

  return errors
}
