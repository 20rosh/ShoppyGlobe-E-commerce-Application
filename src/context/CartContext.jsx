import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])

  const addToCart = (product) => setItems((current) => {
    const existing = current.find((item) => item.id === product.id)
    return existing
      ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...current, { ...product, quantity: 1 }]
  })
  const removeFromCart = (id) => setItems((current) => current.filter((item) => item.id !== id))
  const changeQuantity = (id, quantity) => setItems((current) => current
    .map((item) => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item))
  const cartCount = items.reduce((total, item) => total + item.quantity, 0)
  const value = useMemo(() => ({ items, addToCart, removeFromCart, changeQuantity, cartCount }), [items, cartCount])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
