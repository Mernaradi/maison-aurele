import { Link } from "react-router";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../utils/formatPrice";

// Visar kundvagnen
export default function CartPage() {
  // Hämtar produkterna, funktionen för att ta bort produkter och totalsumman
  const { cartItems, removeFromCart, totalPrice } = useCart();

  // Om kundvagnen är tom visas ett meddelande
  if (cartItems.length === 0) {
    return (
      <section className="center">
        <h1>Varukorg</h1>
        <p className="message">Din varukorg är tom.</p>

        {/* Länk tillbaka till produkterna */}
        <Link to="/" className="button">
          Till produkterna
        </Link>
      </section>
    );
  }

  return (
    <section>
      <h1>Varukorg</h1>

      {/* Går igenom och visar alla produkter i kundvagnen */}
      <ul className="cart-list">
        {cartItems.map((item) => (
          <li key={item.id} className="cart-item">
            {/* Visar produktbild och namn */}
            <img src={item.thumbnail} alt={item.title} />

            <div>
              <h3>{item.title}</h3>

              {/* Visar antal och pris per produkt */}
              <p>
                {item.quantity} st × {formatPrice(item.price)}
              </p>
            </div>

            {/* Visar produktens totala pris */}
            <p className="price">{formatPrice(item.price * item.quantity)}</p>

            {/* Knapp för att ta bort produkten */}
            <button
              type="button"
              className="link-button"
              onClick={() => removeFromCart(item.id)}
            >
              Ta bort
            </button>
          </li>
        ))}
      </ul>

      {/* Visar hela kundvagnens totalsumma */}
      <p className="total">Totalt: {formatPrice(totalPrice)}</p>

      {/* Länk vidare till kassan */}
      <Link to="/kassa" className="button">
        Till kassan
      </Link>
    </section>
  );
}
