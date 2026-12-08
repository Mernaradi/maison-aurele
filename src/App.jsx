import { Route, Routes } from 'react-router'
import Header from './components/Header.jsx'
import CartPage from './pages/CartPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import HomePage from './pages/HomePage.jsx'
import ProductPage from './pages/ProductPage.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/produkt/:id" element={<ProductPage />} />
          <Route path="/varukorg" element={<CartPage />} />
          <Route path="/kassa" element={<CheckoutPage />} />
        </Routes>
      </main>
      <footer className="footer">Maison Aurèle · Ett skolprojekt med produkter från DummyJSON</footer>
    </>
  )
}
