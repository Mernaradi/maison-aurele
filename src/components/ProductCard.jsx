// Importerar Link för att kunna navigera till en produktsida
import { Link } from "react-router";

// Importerar en funktion som formaterar priset
import { formatPrice } from "../utils/formatPrice";

// ProductCard tar emot en produkt som en prop
export default function ProductCard({ product }) {
  return (
    // Varje produktkort ligger i ett listelement
    <li className="product-card">
      {/* Klick på produkten leder till dess egen sida */}
      <Link to={`/produkt/${product.id}`}>
        {/* Visar produktbilden och produktens namn som alternativ text */}
        <img src={product.thumbnail} alt={product.title} loading="lazy" />

        {/* Visar produktens namn */}
        <h3>{product.title}</h3>

        {/* Visar produktens pris i ett formaterat format */}
        <p className="price">{formatPrice(product.price)}</p>
      </Link>
    </li>
  );
}
