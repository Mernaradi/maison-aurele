import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { debounce } from "../utils/debounce";

export default function HomePage() {
  // Sparar produkterna som hämtas från DummyJSON
  const [products, setProducts] = useState([]);

  // Håller reda på om produkterna håller på att laddas
  const [isLoading, setIsLoading] = useState(true);

  // Sparar eventuella felmeddelanden
  const [error, setError] = useState(null);

  // searchInput är texten som användaren skriver i sökfältet
  // search är sökningen som används för att filtrera produkterna
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  // Debounce väntar 500 millisekunder efter att användaren slutat skriva
  // useMemo ser till att samma debounce-funktion återanvänds
  const debouncedSetSearch = useMemo(() => debounce(setSearch, 500), []);

  // Hanterar det som användaren skriver i sökfältet
  function handleSearchChange(event) {
    setSearchInput(event.target.value);
    debouncedSetSearch(event.target.value);
  }

  // Hämtar endast produkter från kategorin beauty när sidan öppnas
  useEffect(() => {
    // Funktion som hämtar produkterna från API:et
    async function fetchProducts() {
      setIsLoading(true);
      setError(null);

      try {
        // Hämtar produkter från DummyJSON:s beauty-kategori
        const response = await fetch(
          "https://dummyjson.com/products/category/beauty?limit=0",
        );

        // Kontrollerar om API-anropet lyckades
        if (!response.ok) {
          throw new Error(`Servern svarade med felkod ${response.status}`);
        }

        // Omvandlar svaret från API:et till JavaScript-data
        const data = await response.json();

        // Sparar produkterna i state
        setProducts(data.products);
      } catch (err) {
        // Hanterar fel om produkterna inte kan hämtas
        console.error(err);
        setError("Kunde inte hämta produkterna. Försök igen senare.");
      } finally {
        // Avslutar laddningen oavsett om hämtningen lyckades eller inte
        setIsLoading(false);
      }
    }

    // Startar hämtningen av produkterna
    fetchProducts();
  }, []);

  // Filtrerar produkterna utifrån det användaren söker efter
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase()),
    );
  }, [products, search]);

  return (
    <section>
      {/* Välkomstsektion på startsidan */}
      <div className="hero">
        <p className="eyebrow">Kollektion 2026</p>
        <h1>
          Tidlös elegans, <em>noga utvald.</em>
        </h1>
      </div>

      {/* Sökfält där användaren kan söka efter sminkprodukter */}
      <div className="filters">
        <div>
          <label htmlFor="search" className="label">
            Sök smink
          </label>

          <input
            id="search"
            type="search"
            placeholder="Sök efter en produkt..."
            value={searchInput}
            onChange={handleSearchChange}
          />
        </div>
      </div>

      {/* Visas medan produkterna hämtas från API:et */}
      {isLoading && <p className="message">Laddar produkter …</p>}

      {/* Visar ett felmeddelande om något går fel */}
      {error && <p className="message error">{error}</p>}

      {/* Visas om sökningen inte hittar några produkter */}
      {!isLoading && !error && filteredProducts.length === 0 && (
        <p className="message">Inga produkter hittades.</p>
      )}

      {/* Visar produktkorten när produkterna har laddats */}
      {!isLoading && !error && (
        <ul className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      )}
    </section>
  );
}
