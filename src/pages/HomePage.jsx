import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import { debounce } from '../utils/debounce'

// Gör om t.ex. "womens-watches" till "Womens watches"
function formatCategory(slug) {
  const text = slug.replaceAll('-', ' ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export default function HomePage() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const [categories, setCategories] = useState([])
  const [category, setCategory] = useState('')

  // searchInput = det som står i rutan, search = det vi faktiskt söker på
  const [searchInput, setSearchInput] = useState('')
  const [search, setSearch] = useState('')

  // Debounce: search uppdateras först när användaren slutat skriva i 500 ms
  const debouncedSetSearch = useMemo(() => debounce(setSearch, 500), [])

  function handleSearchChange(event) {
    setSearchInput(event.target.value)
    setCategory('')
    debouncedSetSearch(event.target.value)
  }

  function handleCategoryChange(event) {
    setCategory(event.target.value)
    setSearchInput('')
    setSearch('')
  }

  // Hämtar listan med kategorier en gång när sidan visas
  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch('https://dummyjson.com/products/category-list')

        if (!response.ok) {
          throw new Error(`Servern svarade med felkod ${response.status}`)
        }

        const data = await response.json()
        setCategories(data)
      } catch (err) {
        console.error(err)
      }
    }

    fetchCategories()
  }, [])

  // Hämtar produkter – alla, en kategori eller ett sökresultat
  useEffect(() => {
    async function fetchProducts() {
      setIsLoading(true)
      setError(null)

      try {
        let url = 'https://dummyjson.com/products?limit=0'

        if (search) {
          url = `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}&limit=0`
        } else if (category) {
          url = `https://dummyjson.com/products/category/${category}?limit=0`
        }

        const response = await fetch(url)

        if (!response.ok) {
          throw new Error(`Servern svarade med felkod ${response.status}`)
        }

        const data = await response.json()
        setProducts(data.products)
      } catch (err) {
        console.error(err)
        setError('Kunde inte hämta produkterna. Försök igen senare.')
      } finally {
        setIsLoading(false)
      }
    }

    fetchProducts()
  }, [search, category])

  return (
    <section>
      <div className="hero">
        <p className="eyebrow">Kollektion 2026</p>
        <h1>
          Tidlös elegans, <em>noga utvald.</em>
        </h1>
      </div>

      <div className="filters">
        <div>
          <label htmlFor="search" className="label">
            Sök produkter
          </label>
          <input
            id="search"
            type="search"
            placeholder="T.ex. perfume eller watch"
            value={searchInput}
            onChange={handleSearchChange}
          />
        </div>

        <div>
          <label htmlFor="category" className="label">
            Kategori
          </label>
          <select id="category" value={category} onChange={handleCategoryChange}>
            <option value="">Alla kategorier</option>
            {categories.map((slug) => (
              <option key={slug} value={slug}>
                {formatCategory(slug)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading && <p className="message">Laddar produkter …</p>}
      {error && <p className="message error">{error}</p>}
      {!isLoading && !error && products.length === 0 && <p className="message">Inga produkter hittades.</p>}

      {!isLoading && !error && (
        <ul className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      )}
    </section>
  )
}
