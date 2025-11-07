import { createContext, useContext, useMemo } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { CartItem, Product, CartContextValue, CartState } from '../types/type'
import { serverCommitCart } from '../api/client'

const CartCtx = createContext<CartContextValue | null>(null)

const KEY = 'shop-explorer-cart-v1'

function calcSubtotal(items: CartItem[]) {
  return items.reduce((acc, it) => acc + it.product.price * it.quantity, 0)
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useLocalStorage<CartState>(KEY, { items: [] })

  const { mutate: commit } = useMutation({
    mutationFn: serverCommitCart
  })

  function optimisticUpdate(next: CartState, onError?: () => void) {
    const prev = state
    setState(next)
    commit(next, {
      onError: () => {
        setState(prev)
        onError?.()
      }
    })
  }

  const api: CartContextValue = useMemo(() => ({
    items: state.items,
    add(product) {
      const exists = state.items.find(i => i.product.id === product.id)
      const next = exists
        ? { items: state.items.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i) }
        : { items: [...state.items, { product, quantity: 1 }] }
      optimisticUpdate(next)
    },
    remove(productId) {
      const next = { items: state.items.filter(i => i.product.id !== productId) }
      optimisticUpdate(next)
    },
    inc(productId) {
      const next = { items: state.items.map(i => i.product.id === productId ? { ...i, quantity: i.quantity + 1 } : i) }
      optimisticUpdate(next)
    },
    dec(productId) {
      const next = { items: state.items.map(i => i.product.id === productId ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i) }
      optimisticUpdate(next)
    },
    clear() {
      optimisticUpdate({ items: [] })
    },
    subtotal: calcSubtotal(state.items),
    total: calcSubtotal(state.items)
  }), [state])

  return <CartCtx.Provider value={api}>{children}</CartCtx.Provider>
}

export function useCart() {
  const ctx = useContext(CartCtx)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
