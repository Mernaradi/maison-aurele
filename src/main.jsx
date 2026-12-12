import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

// Typsnitt och CSS
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/jost/latin-300.css";
import "@fontsource/jost/latin-500.css";
import "./index.css";

// Huvudkomponenten och kundvagnen
import App from "./App.jsx";
import { CartProvider } from "./context/CartContext.jsx";

// Hittar root-elementet i index.html och startar React
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Gör navigering mellan sidor möjlig */}
    <BrowserRouter>
      {/* Gör kundvagnen tillgänglig i hela appen */}
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
);
