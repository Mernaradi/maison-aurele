import { Link } from 'react-router'
import { formatPrice } from '../utils/formatPrice'

export default function ProductCard({ product }) {
  return (
    <li className="product-card">
      <Link to={`/produkt/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        <h3>{product.title}</h3>
        <p className="price">{formatPrice(product.price)}</p>
      </Link>
    </li>
  )
}
