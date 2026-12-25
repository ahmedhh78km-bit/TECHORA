import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useShop } from '../../store/shopStore.js'
import { useToast } from '../../components/ui/Toast.jsx'
import { getProduct } from '../../data/products.js'
import { shopImageSrc } from '../../data/shopImages.js'
import ShippingForm from './components/ShippingForm.jsx'
import PaymentMethod from './components/PaymentMethod.jsx'
import CheckoutSummary from './components/CheckoutSummary.jsx'
import { INITIAL_SHIPPING, validateShipping } from './validation.js'
import { ORDER_STORAGE_KEY, generateOrderRef } from './orderUtils.js'
import { setPageMeta } from '../../utils/seo.js'

export default function Checkout() {
  const { cart } = useShop()
  const navigate = useNavigate()
  const notify = useToast()

  const [shipping, setShipping] = useState(INITIAL_SHIPPING)
  const [errors, setErrors] = useState({})
  const [payment, setPayment] = useState('cod')
  const [placing, setPlacing] = useState(false)

  const items = Object.entries(cart)
    .map(([id, qty]) => ({ product: getProduct(id), qty }))
    .filter((entry) => entry.product)

  useEffect(() => {
    window.scrollTo(0, 0)
    setPageMeta(
      'Checkout',
      'Complete your TECHORA demo order — review shipping details and payment method. No real payment is processed.'
    )
  }, [])

  if (items.length === 0) {
    return <Navigate to="/cart" replace />
  }

  const updateField = (name, value) => {
    setShipping((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev))
  }

  const handlePlaceOrder = () => {
    if (placing) return

    // Validate cart contents and quantities
    const invalid = items.find(
      ({ product, qty }) => qty < 1 || qty > (product.stock ?? 0)
    )
    if (invalid) {
      notify(
        `${invalid.product.name} has unavailable quantity — please update your cart.`,
        'error'
      )
      return
    }

    const validationErrors = validateShipping(shipping)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      notify('Please fix the highlighted shipping fields.')
      return
    }

    setPlacing(true)

    const order = {
      ref: generateOrderRef(),
      createdAt: new Date().toISOString(),
      payment,
      cartCleared: false,
      items: items.map(({ product, qty }) => ({
        id: product.id,
        name: product.name,
        brand: product.brand,
        image: shopImageSrc(product),
        qty,
        price: product.price,
        oldPrice: product.oldPrice,
      })),
      shipping: {
        name: shipping.fullName.trim(),
        phone: shipping.phone.trim(),
        country: shipping.country,
        city: shipping.city.trim(),
        area: shipping.area.trim(),
        street: shipping.street.trim(),
        building: shipping.building.trim(),
        apartment: shipping.apartment.trim(),
      },
    }

    try {
      sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order))
    } catch {
      // storage unavailable — still navigate with in-memory fallback below
    }

    // Cart is cleared by the order-success page once the confirmation renders,
    // so the /order-success navigation is never pre-empted by the empty-cart
    // redirect on this route.
    navigate('/order-success')
  }

  return (
    <div className="bg-bg">
      <div className="container-x py-6 sm:py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-text-secondary">
            <li>
              <Link to="/" className="transition-colors hover:text-primary">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5 text-border" aria-hidden="true" />
              <Link to="/cart" className="transition-colors hover:text-primary">
                Cart
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5 text-border" aria-hidden="true" />
              <span className="font-medium text-text">Checkout</span>
            </li>
          </ol>
        </nav>

        {/* Header */}
        <div className="mt-6">
          <h1 className="text-2xl font-extrabold tracking-tight text-text sm:text-3xl">
            Complete Your Order
          </h1>
          <p className="mt-1.5 text-sm text-text-secondary sm:text-base">
            A frontend demo checkout — review your details and place a
            simulated order. No payment is processed.
          </p>
        </div>

        {/* Layout */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-[1fr_400px] lg:gap-10">
          <div className="flex flex-col gap-6">
            <ShippingForm
              values={shipping}
              errors={errors}
              onChange={updateField}
            />
            <PaymentMethod value={payment} onChange={setPayment} />
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <CheckoutSummary
              items={items}
              onPlaceOrder={handlePlaceOrder}
              placing={placing}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
