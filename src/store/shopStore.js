import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'techora-shop-v1'
const listeners = new Set()

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return {
      cart: parsed.cart && typeof parsed.cart === 'object' ? parsed.cart : {},
      wishlist:
        Array.isArray(parsed.wishlist) &&
        parsed.wishlist.every((id) => typeof id === 'string')
          ? parsed.wishlist
          : [],
    }
  } catch {
    return null
  }
}

const persisted = loadPersisted()
let state = persisted ?? { cart: {}, wishlist: [] }

function persist() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ cart: state.cart, wishlist: state.wishlist })
    )
  } catch {
    // storage unavailable — state still works in-memory
  }
}

function setState(next) {
  state = next
  persist()
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return state
}

export function useShop() {
  return useSyncExternalStore(subscribe, getSnapshot)
}

export function cartItemCount(cart) {
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0)
}

export function addToCart(id, qty = 1) {
  setState({
    ...state,
    cart: { ...state.cart, [id]: (state.cart[id] ?? 0) + qty },
  })
}

export function removeFromCart(id) {
  const cart = { ...state.cart }
  delete cart[id]
  setState({ ...state, cart })
}

export function setCartQty(id, qty) {
  const cart = { ...state.cart }
  if (qty <= 0) delete cart[id]
  else cart[id] = qty
  setState({ ...state, cart })
}

export function toggleWishlist(id) {
  const has = state.wishlist.includes(id)
  setState({
    ...state,
    wishlist: has
      ? state.wishlist.filter((item) => item !== id)
      : [...state.wishlist, id],
  })
}

