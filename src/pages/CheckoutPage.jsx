import { useState } from "react";
import { Link } from "react-router";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../utils/formatPrice";

// Visar kassasidan där kunden slutför sin beställning
export default function CheckoutPage() {
  // Hämtar produkterna, totalsumman och funktionen för att tömma kundvagnen
  const { cartItems, totalPrice, clearCart } = useCart();

  // Sparar kundens namn och adress
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  // Håller reda på om beställningen har genomförts
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Hanterar när kunden skickar in formuläret
  function handleSubmit(event) {
    event.preventDefault();

    // Visar en bekräftelse och tömmer kundvagnen
    setOrderPlaced(true);
    clearCart();
  }

  // Visar en bekräftelse när beställningen är genomförd
  if (orderPlaced) {
    return (
      <section className="center">
        <p className="eyebrow">Beställning mottagen</p>
        <h1>Tack för din beställning, {name}!</h1>
        <p>Dina varor skickas till {address}.</p>

        {/* Länk tillbaka till startsidan */}
        <Link to="/" className="button">
          Fortsätt handla
        </Link>
      </section>
    );
  }

  // Kontrollerar om kundvagnen är tom
  if (cartItems.length === 0) {
    return (
      <section className="center">
        <h1>Kassa</h1>
        <p className="message">Varukorgen är tom.</p>

        {/* Länk tillbaka till produkterna */}
        <Link to="/" className="button">
          Till produkterna
        </Link>
      </section>
    );
  }

  return (
    <section className="checkout">
      <h1>Kassa</h1>

      {/* Visar summan som kunden ska betala */}
      <p className="total">Att betala: {formatPrice(totalPrice)}</p>

      {/* Formulär där kunden fyller i sina uppgifter */}
      <form onSubmit={handleSubmit} className="form">
        <label htmlFor="name" className="label">
          Namn
        </label>
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label htmlFor="address" className="label">
          Adress
        </label>
        <input
          id="address"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          required
        />

        {/* Knapp som slutför den simulerade beställningen */}
        <button type="submit" className="button">
          Lägg order
        </button>
      </form>
    </section>
  );
}
