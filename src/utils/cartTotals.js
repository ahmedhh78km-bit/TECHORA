// Shared cart pricing — single source of truth for Cart and Checkout totals.

export const FREE_SHIPPING_THRESHOLD = 5000
export const FLAT_SHIPPING_FEE = 150

/**
 * @param {Array<{ product: object, qty: number }>} items
 * @returns {{ itemCount, subtotal, discount, shipping, total }}
 */
export function computeCartTotals(items) {
  const itemCount = items.reduce((sum, { qty }) => sum + qty, 0)
  const subtotal = items.reduce(
    (sum, { product, qty }) => sum + product.price * qty,
    0
  )
  const discount = items.reduce(
    (sum, { product, qty }) =>
      sum + (product.oldPrice ? (product.oldPrice - product.price) * qty : 0),
    0
  )
  const shipping =
    subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE
  const total = subtotal - discount + shipping
  return { itemCount, subtotal, discount, shipping, total }
}
