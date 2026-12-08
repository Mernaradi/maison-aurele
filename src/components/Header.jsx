import { Link, NavLink } from 'react-router'
import { useCart } from '../context/CartContext.jsx'

export default function Header() {
  const { totalCount } = useCart()

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo">
          Maison <em>Aurèle</em>
        </Link>
        <nav className="header__nav">
          <NavLink to="/" end>
            Produkter
          </NavLink>
          <NavLink to="/varukorg">Varukorg ({totalCount})</NavLink>
        </nav>
      </div>
    </header>
  )
}
