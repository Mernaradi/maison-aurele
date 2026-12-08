import { useState } from 'react'
import { Link } from 'react-router'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/formatPrice'

export default function CheckoutPage() {
  const { cartItems, totalPrice, clearCart } = useCart()
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [orderPlaced, setOrderPlaced] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    // Ingen riktig beställning skickas – vi visar bara en bekräftelse
    setOrderPlaced(true)
    clearCart()
  }

  if (orderPlaced) {
    return (
      <section className="center">
        <p className="eyebrow">Beställning mottagen</p>
        <h1>Tack för din beställning, {name}!</h1>
        <p>Dina varor skickas till {address}.</p>
        <Link to="/" className="button">
          Fortsätt handla
        </Link>
      </section>
    )
  }

  if (cartItems.length === 0) {
    return (
      <section className="center">
        <h1>Kassa</h1>
        <p className="message">Varukorgen är tom.</p>
        <Link to="/" className="button">
          Till produkterna
        </Link>
      </section>
    )
  }

  return (
    <section className="checkout">
      <h1>Kassa</h1>
      <p className="total">Att betala: {formatPrice(totalPrice)}</p>

      <form onSubmit={handleSubmit} className="form">
        <label htmlFor="name" className="label">
          Namn
        </label>
        <input id="name" value={name} onChange={(event) => setName(event.target.value)} required />

        <label htmlFor="address" className="label">
          Adress
        </label>
        <input id="address" value={address} onChange={(event) => setAddress(event.target.value)} required />

        <button type="submit" className="button">
          Lägg order
        </button>
      </form>
    </section>
  )
}
