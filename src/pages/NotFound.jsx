import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { Button } from '../components/ui/Button.jsx'
import { setPageMeta } from '../utils/seo.js'

export default function NotFound() {
  useEffect(() => {
    setPageMeta('Page not found', 'The page you are looking for does not exist.')
  }, [])

  return (
    <section className="bg-bg-secondary">
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary">
          TECHORA
        </p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 max-w-md text-text-secondary">
          The page you're looking for doesn't exist or may have been moved.
          Head back home to keep exploring.
        </p>
        <Button to="/" variant="primary" size="lg" className="mt-8">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Button>
      </div>
    </section>
  )
}
