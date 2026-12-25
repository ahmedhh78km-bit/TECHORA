import { createContext, useCallback, useContext, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info } from 'lucide-react'

const ToastContext = createContext(() => {})

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)

  const notify = useCallback((message, tone = 'info') => {
    setToast({ id: Date.now(), message, tone })
  }, [])

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <ToastHost toast={toast} onDone={() => setToast(null)} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}

function ToastHost({ toast, onDone }) {
  const success = toast?.tone === 'success'
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-24 z-[90] flex justify-center px-4 lg:bottom-8"
      aria-live="polite"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onAnimationComplete={() => {
              setTimeout(onDone, 2600)
            }}
            className="pointer-events-auto flex max-w-sm items-center gap-2.5 rounded-xl border border-white/10 bg-navy px-4 py-3 text-sm font-medium text-white shadow-card"
            role="status"
          >
            {success ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            ) : (
              <Info className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
