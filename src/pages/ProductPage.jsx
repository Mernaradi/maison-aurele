import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/formatPrice'

export default function ProductPage() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    async function fetchProduct() {
      setIsLoading(true)
      setError(null)

      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`)

        if (!response.ok) {
          throw new Error(`Servern svarade med felkod ${response.status}`)
        }

        const data = await response.json()
        setProduct(data)
      } catch (err) {
        console.error(err)
        setError('Kunde inte hämta produkten. Den kanske inte finns.')
      } finally {
        setIsLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  function handleAddToCart() {
    addToCart(product, quantity)
    setAdded(true)
  }

  if (isLoading) return <p className="message">Laddar produkt …</p>
  if (error) return <p className="message error">{error}</p>

  return (
    <article className="product">
      <img src={product.images[0]} alt={product.title} />

      <div className="product__info">
        <p className="eyebrow">{product.brand}</p>
        <h1>{product.title}</h1>
        <p className="price">{formatPrice(product.price)}</p>
        <p>{product.description}</p>

        <label htmlFor="quantity" className="label">
          Antal
        </label>
        <input
          id="quantity"
          type="number"
          min="1"
          max="10"
          value={quantity}
          onChange={(event) => setQuantity(Math.max(1, Number(event.target.value)))}
          className="quantity"
        />

        <button type="button" className="button" onClick={handleAddToCart}>
          Lägg i varukorgen
        </button>

        {added && (
          <p className="message success">
            Tillagd i varukorgen! <Link to="/varukorg">Gå till varukorgen</Link>
          </p>
        )}
      </div>
    </article>
  )
}
