import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn.js'

export function LogoMark({ className }) {
  return (
    <span
      className={cn(
        'inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary shadow-lift',
        className
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none">
        <path
          d="M7 4v6a5 5 0 0 0 10 0V4"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M12 15v5M9 20h6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="17.5" cy="17.5" r="1.6" fill="currentColor" />
      </svg>
    </span>
  )
}

export function Logo({ className, onDark = false, navy = false, withImage = false, textOnly = false }) {
  const [imgError, setImgError] = useState(false)

  return (
    <Link
      to="/"
      aria-label="TECHORA — home"
      className={cn('inline-flex items-center gap-2.5', className)}
    >
      {withImage && !imgError ? (
        <img
          src="/images/brand/techora-logo.png"
          alt="TECHORA Logo"
          onError={() => setImgError(true)}
          className="h-11 w-auto max-w-[180px] object-contain"
        />
      ) : (
        <>
          {!textOnly && <LogoMark />}
          <span
            className={cn(
              'text-[17px] font-extrabold tracking-tight transition-colors duration-300',
              onDark ? 'text-white' : navy ? 'text-navy' : 'text-text'
            )}
          >
            TECH
            <span className={cn('transition-colors duration-300', onDark ? 'text-sky-300' : 'text-primary')}>ORA</span>
          </span>
        </>
      )}
    </Link>
  )
}

export default Logo
