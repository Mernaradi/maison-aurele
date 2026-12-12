// Importerar länkar för att kunna navigera mellan sidor
import { Link, NavLink } from "react-router";

// Hämtar funktionen som ger tillgång till kundvagnen
import { useCart } from "../context/CartContext.jsx";

// Header är webbshopens sidhuvud
export default function Header() {
  // Hämtar det totala antalet produkter i kundvagnen
  const { totalCount } = useCart();

  return (
    <header className="header">
      <div className="container header__inner">
        {/* Logotypen länkar tillbaka till startsidan */}
        <Link to="/" className="header__logo">
          Maison <em>Aurèle</em>
        </Link>

        {/* Navigeringen mellan webbshopens sidor */}
        <nav className="header__nav">
          {/* Länk till startsidan med produkterna */}
          <NavLink to="/" end>
            Produkter
          </NavLink>

          {/* Länk till kundvagnen som visar antal produkter */}
          <NavLink to="/varukorg">Varukorg ({totalCount})</NavLink>
        </nav>
      </div>
    </header>
  );
}
