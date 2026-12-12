import { createContext, useContext, useState } from "react";

// Skapar en gemensam Context för kundvagnen
const CartContext = createContext();

// Delar kundvagnen med alla sidor i webbshoppen
export function CartProvider({ children }) {
  // Sparar alla produkter som finns i kundvagnen
  const [cartItems, setCartItems] = useState([]);

  // Lägger till en produkt i kundvagnen
  function addToCart(product, quantity) {
    setCartItems((items) => {
      // Kontrollerar om produkten redan finns i kundvagnen
      const existing = items.find((item) => item.id === product.id);

      // Om produkten redan finns ökar vi dess antal
      if (existing) {
        return items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      // Om produkten inte finns lägger vi till den i en ny lista
      return [
        ...items,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity,
        },
      ];
    });
  }

  // Tar bort en produkt från kundvagnen med hjälp av dess ID
  function removeFromCart(id) {
    setCartItems((items) => items.filter((item) => item.id !== id));
  }

  // Tömmer hela kundvagnen
  function clearCart() {
    setCartItems([]);
  }

  // Räknar ut det totala priset för alla produkter
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  // Räknar ut det totala antalet produkter i kundvagnen
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Gör kundvagnens data och funktioner tillgängliga för andra komponenter
  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        clearCart,
        totalPrice,
        totalCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// En egen hook som gör det enkelt att använda kundvagnen i andra komponenter
export function useCart() {
  return useContext(CartContext);
}
