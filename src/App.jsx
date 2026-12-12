// Hämtar funktioner för att bestämma vilken sida som ska visas
import { Route, Routes } from "react-router";

// Hämtar sidhuvudet och de olika sidorna
import Header from "./components/Header.jsx";
import CartPage from "./pages/CartPage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import ProductPage from "./pages/ProductPage.jsx";

// Huvudkomponenten för hela webshoppen
export default function App() {
  return (
    <>
      {/* Sidhuvudet visas på alla sidor */}
      <Header />

      {/* Här visas innehållet på den valda sidan */}
      <main className="container">
        <Routes>
          {/* Startsidan */}
          <Route path="/" element={<HomePage />} />

          {/* Produktsidan, där :id anger produktens ID */}
          <Route path="/produkt/:id" element={<ProductPage />} />

          {/* Kundvagnen */}
          <Route path="/varukorg" element={<CartPage />} />

          {/* Kassan */}
          <Route path="/kassa" element={<CheckoutPage />} />
        </Routes>
      </main>

      {/* Sidfoten visas på alla sidor */}
      <footer className="footer">
        Maison Aurèle · Ett skolprojekt med produkter från DummyJSON
      </footer>
    </>
  );
}
