import { Link } from 'react-router'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/formatPrice'

export default function CartPage() {
  const { cartItems, removeFromCart, totalPrice } = useCart()

  if (cartItems.length === 0) {
    return (
      <section className="center">
        <h1>Varukorg</h1>
        <p className="message">Din varukorg är tom.</p>
        <Link to="/" className="button">
          Till produkterna
        </Link>
      </section>
    )
  }

  return (
    <section>
      <h1>Varukorg</h1>

      <ul className="cart-list">
        {cartItems.map((item) => (
          <li key={item.id} className="cart-item">
            <img src={item.thumbnail} alt={item.title} />
            <div>
              <h3>{item.title}</h3>
              <p>
                {item.quantity} st × {formatPrice(item.price)}
              </p>
            </div>
            <p className="price">{formatPrice(item.price * item.quantity)}</p>
            <button type="button" className="link-button" onClick={() => removeFromCart(item.id)}>
              Ta bort
            </button>
          </li>
        ))}
      </ul>

      <p className="total">Totalt: {formatPrice(totalPrice)}</p>

      <Link to="/kassa" className="button">
        Till kassan
      </Link>
    </section>
  )
}
