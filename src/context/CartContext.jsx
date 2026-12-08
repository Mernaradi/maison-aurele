import { createContext, useContext, useState } from 'react'

const CartContext = createContext()

// Delar varukorgen med alla sidor, så att Header, Produktsida, Varukorg och Kassa ser samma data
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])

  function addToCart(product, quantity) {
    setCartItems((items) => {
      const existing = items.find((item) => item.id === product.id)

      if (existing) {
        return items.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item,
        )
      }

      return [
        ...items,
        { id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail, quantity },
      ]
    })
  }

  function removeFromCart(id) {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  function clearCart() {
    setCartItems([])
  }

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, totalPrice, totalCount }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}
