// DummyJSON anger priser i dollar

// Formaterar priset så att det alltid visas med två decimaler
export function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}
