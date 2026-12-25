export const ORDER_STORAGE_KEY = 'techora-demo-order'

export function generateOrderRef() {
  const stamp = Date.now().toString(36).toUpperCase()
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `TX-${stamp}-${rand}`
}
