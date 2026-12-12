import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { useCart } from "../context/CartContext.jsx";
import { formatPrice } from "../utils/formatPrice";

// Visar en enskild produktsida
export default function ProductPage() {
  // Hämtar produktens ID från webbadressen
  const { id } = useParams();

  // Hämtar funktionen för att lägga till produkter i kundvagnen
  const { addToCart } = useCart();

  // Sparar produktens information
  const [product, setProduct] = useState(null);

  // Håller reda på om produkten laddas
  const [isLoading, setIsLoading] = useState(true);

  // Sparar eventuella felmeddelanden
  const [error, setError] = useState(null);

  // Sparar hur många produkter användaren vill köpa
  const [quantity, setQuantity] = useState(1);

  // Visar om produkten har lagts till i kundvagnen
  const [added, setAdded] = useState(false);

  // Hämtar produkten från DummyJSON
  useEffect(() => {
    async function fetchProduct() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);

        // Kontrollerar att hämtningen lyckades
        if (!response.ok) {
          throw new Error(`Servern svarade med felkod ${response.status}`);
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        // Visar fel om produkten inte kunde hämtas
        console.error(err);
        setError("Kunde inte hämta produkten. Den kanske inte finns.");
      } finally {
        // Avslutar laddningen
        setIsLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  // Lägger till produkten med valt antal i kundvagnen
  function handleAddToCart() {
    addToCart(product, quantity);
    setAdded(true);
  }

  // Visar meddelande medan produkten laddas
  if (isLoading) return <p className="message">Laddar produkt …</p>;

  // Visar felmeddelande om något går fel
  if (error) return <p className="message error">{error}</p>;

  return (
    <article className="product">
      {/* Produktbild */}
      <img src={product.images[0]} alt={product.title} />

      <div className="product__info">
        {/* Produktens varumärke, namn, pris och beskrivning */}
        <p className="eyebrow">{product.brand}</p>
        <h1>{product.title}</h1>
        <p className="price">{formatPrice(product.price)}</p>
        <p>{product.description}</p>

        {/* Användaren väljer antal */}
        <label htmlFor="quantity" className="label">
          Antal
        </label>
        <input
          id="quantity"
          type="number"
          min="1"
          value={quantity}
          onChange={(event) =>
            setQuantity(Math.max(1, Number(event.target.value)))
          }
          className="quantity"
        />

        {/* Knapp för att lägga till produkten */}
        <button type="button" className="button" onClick={handleAddToCart}>
          Lägg i varukorgen
        </button>

        {/* Bekräftelse när produkten har lagts till */}
        {added && (
          <p className="message success">
            Tillagd i varukorgen! <Link to="/varukorg">Gå till varukorgen</Link>
          </p>
        )}
      </div>
    </article>
  );
}
