import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn.js'

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 select-none ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ' +
  'active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary:
    'bg-primary text-white shadow-lift hover:bg-primary-hover hover:shadow-[0_16px_40px_-12px_rgb(37_99_235/0.55)]',
  outline:
    'border border-border bg-white text-text hover:border-primary/40 hover:text-primary hover:bg-light-blue/60',
  'on-dark':
    'bg-white text-navy shadow-card hover:bg-slate-100',
  'ghost-dark':
    'border border-white/25 text-white/90 backdrop-blur-sm hover:border-white/60 hover:bg-white/10 hover:text-white',
}

const sizes = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[15px]',
  xl: 'h-14 px-8 text-base',
}

export function Button({ variant = 'primary', size = 'md', className, to, ...props }) {
  const classes = cn(base, variants[variant], sizes[size], className)

  if (to) {
    return <Link to={to} className={classes} {...props} />
  }

  return (
    <button type="button" className={classes} {...props} />
  )
}

export default Button
