# Maison Aurèle – webshop i React

Maison Aurèle är en webshop byggd med **React** och **Vite**. Butiken hämtar sina produkter från det öppna
test-API:t [DummyJSON](https://dummyjson.com). Användaren kan bläddra bland produkter, söka, filtrera på
kategori, öppna en produktsida, lägga varor i en kundvagn och slutföra en simulerad beställning.

Projektet är gjort i kurserna **Frontend Ramverk** och **JavaScript Avancerat** på YH-utbildningen
Fullstackutvecklare.

---

## Innehåll

1. [Funktioner](#funktioner)
2. [Teknik](#teknik)
3. [Krav för att köra projektet](#krav-för-att-köra-projektet)
4. [Installation och start](#installation-och-start)
5. [Projektstruktur](#projektstruktur)
6. [Så fungerar applikationen](#så-fungerar-applikationen)
7. [API-anrop](#api-anrop)
8. [Debounce](#debounce)
9. [Felhantering med try...catch](#felhantering-med-trycatch)
10. [Design och användarupplevelse](#design-och-användarupplevelse)
11. [Säkerhet](#säkerhet)
12. [Begränsningar](#begränsningar)
13. [Möjliga förbättringar](#möjliga-förbättringar)

---

## Funktioner

### Produktlista (startsidan)

- Hämtar och visar alla produkter från DummyJSON med **namn, pris och bild**.
- En **sökruta** där sökningen görs först när användaren slutat skriva (debounce).
- En **rullgardinsmeny med kategorier**, till exempel _Beauty_, _Fragrances_ och _Womens watches_.
- Ett klick på en produkt öppnar dess produktsida.

### Produktsida

- Visar **namn, varumärke, pris, beskrivning och bild** för en produkt.
- Användaren väljer **antal** och lägger produkten i kundvagnen med knappen _Lägg i varukorgen_.
- En bekräftelse visas, med en länk till varukorgen.

### Kundvagn

- Visar en **översikt över valda produkter**: bild, namn, antal, styckpris och radsumma.
- Visar **totalt pris** för hela kundvagnen.
- Produkter kan tas bort.
- Antalet varor syns hela tiden i menyn, till exempel _Varukorg (3)_.

### Kassa och orderbekräftelse

- Ett formulär där användaren fyller i **namn och adress**. Båda fälten är obligatoriska.
- Knappen _Lägg order_ simulerar en beställning: en **bekräftelse** visas med användarens namn och adress,
  och kundvagnen töms. Ingen riktig beställning skickas (ingen POST-request).

### Felhantering och laddning

- Texten _Laddar …_ visas medan data hämtas.
- Ett tydligt felmeddelande visas om API:t inte svarar, om internet saknas eller om en produkt inte finns.

---

## Teknik

| Teknik              | Användning i projektet                                                              |
| ------------------- | ----------------------------------------------------------------------------------- |
| **React 19**        | Funktionella komponenter och hooks                                                  |
| **Vite**            | Utvecklingsserver och byggverktyg (projektet skapades med `npm create vite@latest`) |
| **React Router**    | Navigering mellan sidorna Hem, Produktsida, Varukorg och Kassa                      |
| **`useState`**      | Tillstånd, till exempel produkter, sökord, vald kategori och antal                  |
| **`useEffect`**     | Sidoeffekter, i det här projektet API-anropen                                       |
| **`useContext`**    | Delar kundvagnen mellan alla sidor (`CartContext`)                                  |
| **`fetch`**         | Alla anrop till DummyJSON                                                           |
| **`async`/`await`** | Gör den asynkrona koden lätt att läsa                                               |
| **CSS**             | All styling i en egen CSS-fil, med CSS-variabler, Grid, Flexbox och media queries   |
| **ES-moduler**      | Koden är uppdelad i filer med `import` och `export`                                 |

---

## Krav för att köra projektet

- [Node.js](https://nodejs.org) version 20 eller senare. Kontrollera din version med `node -v`.
- npm, som installeras automatiskt tillsammans med Node.js.
- Internetanslutning, eftersom produkterna hämtas från DummyJSON.

---

## Installation och start

**1. Klona projektet**

```bash
git clone https://github.com/Mernaradi/maison-aurele.git
```

**2. Gå in i projektmappen**

```bash
cd maison-aurele
```

**3. Installera beroenden**

```bash
npm install
```

Det här laddar ner React, React Router, Vite och de andra paketen till mappen `node_modules`. Mappen laddas
inte upp till GitHub (den står i `.gitignore`), så det här steget behöver alltid göras efter kloning.

**4. Starta utvecklingsservern**

```bash
npm run dev
```

**5. Öppna butiken**

Öppna adressen som visas i terminalen, oftast <http://localhost:5173>. Sidan uppdateras automatiskt när man
sparar en ändring i koden. Stoppa servern med `Ctrl + C`.

### Tillgängliga kommandon

| Kommando          | Vad det gör                                             |
| ----------------- | ------------------------------------------------------- |
| `npm install`     | Installerar alla beroenden                              |
| `npm run dev`     | Startar utvecklingsservern                              |
| `npm run build`   | Bygger en optimerad version av appen till mappen `dist` |
| `npm run preview` | Visar den byggda versionen lokalt                       |
| `npm run lint`    | Kontrollerar koden efter vanliga fel                    |

---

## Projektstruktur

```
maison-aurele/
├── index.html                  Grundsidan som React-appen laddas in i
├── package.json                Projektets namn, kommandon och beroenden
├── vite.config.js              Inställningar för Vite
├── public/
│   └── favicon.svg             Ikonen i webbläsarfliken
└── src/
    ├── main.jsx                Startpunkt: kopplar in router och kundvagn runt appen
    ├── App.jsx                 Sidhuvud, sidfot och alla routes
    ├── index.css               All styling
    ├── components/
    │   ├── Header.jsx          Logga och meny, som visar antal varor i kundvagnen
    │   └── ProductCard.jsx     Ett produktkort i produktlistan
    ├── context/
    │   └── CartContext.jsx     Kundvagnen: data och funktioner som alla sidor delar
    ├── pages/
    │   ├── HomePage.jsx        Produktlista, sökning och kategorier
    │   ├── ProductPage.jsx     En produkt med val av antal
    │   ├── CartPage.jsx        Kundvagnen med totalpris
    │   └── CheckoutPage.jsx    Kassan med formulär och orderbekräftelse
    └── utils/
        ├── debounce.js         Debounce-funktionen
        └── formatPrice.js      Skriver ut priser, t.ex. $12.99
```

Koden är uppdelad efter ansvar. **Sidor** (`pages`) är hela vyer, **komponenter** (`components`) är delar som
återanvänds, **context** innehåller data som flera sidor delar och **utils** innehåller små hjälpfunktioner.
Det gör koden lättare att hitta i, att återanvända och att ändra.

---

## Så fungerar applikationen

### Sidor och navigering

React Router kopplar varje adress till en sida (se `App.jsx`):

| Adress         | Sida           | Innehåll                             |
| -------------- | -------------- | ------------------------------------ |
| `/`            | `HomePage`     | Produktlista, sökning och kategorier |
| `/produkt/:id` | `ProductPage`  | En produkt, t.ex. `/produkt/1`       |
| `/varukorg`    | `CartPage`     | Kundvagnen                           |
| `/kassa`       | `CheckoutPage` | Kassa och orderbekräftelse           |

Länkar görs med `Link` och `NavLink` från React Router. Därför byter appen sida utan att hela webbplatsen
laddas om. Det är det som gör den till en **SPA** (Single Page Application).

På produktsidan läses `:id` ut ur adressen med `useParams()`. Det id:t används sedan i API-anropet.

### Flödet steg för steg

1. `main.jsx` startar appen och lägger `BrowserRouter` (navigering) och `CartProvider` (kundvagnen) runt den.
2. Användaren hamnar på `/`. `HomePage` hämtar produkterna i en `useEffect` och visar dem som `ProductCard`.
3. Ett klick på en produkt leder till `/produkt/1`. `ProductPage` läser ut `1` med `useParams()` och hämtar
   produkten.
4. När användaren klickar på _Lägg i varukorgen_ anropas `addToCart(product, quantity)` från `CartContext`.
5. Kundvagnen uppdateras, och siffran i menyn ändras direkt, eftersom `Header` läser från samma context.
6. I kassan fyller användaren i namn och adress. _Lägg order_ visar en bekräftelse och tömmer kundvagnen.

### Tillståndshantering (state)

- **Lokalt state med `useState`.** Varje sida håller sin egen data, till exempel `products`, `isLoading` och
  `error` på startsidan, eller `quantity` på produktsidan.
- **Delat state med Context.** Kundvagnen behövs på flera sidor: menyn, produktsidan, varukorgen och kassan. I
  stället för att skicka den som props genom många komponenter ligger den i `CartContext.jsx`. Sidorna hämtar
  den med `useCart()`.

`CartContext` innehåller:

| Namn                           | Vad det är                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| `cartItems`                    | Lista med produkterna i kundvagnen                                                         |
| `addToCart(product, quantity)` | Lägger till en produkt. Om den redan finns ökas antalet i stället för att en ny rad skapas |
| `removeFromCart(id)`           | Tar bort en produkt                                                                        |
| `clearCart()`                  | Tömmer kundvagnen (används efter beställning)                                              |
| `totalPrice`                   | Totalpris, räknat med `reduce()`                                                           |
| `totalCount`                   | Totalt antal varor, visas i menyn                                                          |

---

## API-anrop

Alla anrop görs med `fetch` mot [DummyJSON](https://dummyjson.com/docs/products). Svaren är i JSON-format.

| Anrop                                                   | Var               | Syfte                                              |
| ------------------------------------------------------- | ----------------- | -------------------------------------------------- |
| `GET https://dummyjson.com/products?limit=0`            | `HomePage.jsx`    | Hämtar alla produkter till produktlistan           |
| `GET https://dummyjson.com/products/:id`                | `ProductPage.jsx` | Hämtar en specifik produkt till produktsidan       |
| `GET https://dummyjson.com/products/search?q=...`       | `HomePage.jsx`    | Söker efter produkter                              |
| `GET https://dummyjson.com/products/category-list`      | `HomePage.jsx`    | Hämtar listan med kategorier till rullgardinsmenyn |
| `GET https://dummyjson.com/products/category/:kategori` | `HomePage.jsx`    | Hämtar produkterna i en kategori                   |

`?limit=0` betyder att alla produkter hämtas. Utan den skickar DummyJSON bara de 30 första.

Sökning och kategori används inte samtidigt. När användaren skriver i sökrutan nollställs kategorin, och när
en kategori väljs töms sökrutan. Det gör resultatet tydligt för användaren.

---

## Debounce

### Vad är debounce?

Debounce betyder att man **väntar med att köra en funktion tills det har varit tyst en viss tid**. Kommer det
ett nytt anrop innan tiden har gått börjar väntan om från början. Bara det sista anropet körs.

En vardaglig liknelse är en hiss som väntar tills den sista personen har klivit in innan den åker, i stället
för att åka en gång per person.

### Implementation

Funktionen finns i `src/utils/debounce.js`:

```js
export function debounce(callback, delay) {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}
```

Så fungerar den:

1. `debounce` tar emot en funktion (`callback`) och en väntetid i millisekunder (`delay`).
2. Den returnerar en **ny funktion**. Variabeln `timeoutId` lever kvar mellan anropen tack vare en
   _closure_, alltså att den inre funktionen "minns" variablerna från den yttre.
3. Varje gång den nya funktionen anropas stoppas den gamla timern med `clearTimeout`, och en ny startas med
   `setTimeout`.
4. Först när inget nytt anrop har kommit under `delay` millisekunder körs `callback`, med de senaste argumenten.

### Var och varför den används

Debounce används i **sökrutan** på startsidan (`src/pages/HomePage.jsx`):

```js
const [searchInput, setSearchInput] = useState("");
const [search, setSearch] = useState("");

const debouncedSetSearch = useMemo(() => debounce(setSearch, 500), []);

function handleSearchChange(event) {
  setSearchInput(event.target.value);
  debouncedSetSearch(event.target.value);
}
```

- `searchInput` är det som står i rutan. Det uppdateras direkt, så att användaren ser det hon skriver.
- `search` är det som faktiskt används i API-anropet. Det uppdateras först 500 ms efter att användaren slutat
  skriva.
- `useEffect` som hämtar produkter beror på `search`. Därför görs API-anropet först när `search` ändras.
- `useMemo` gör att den debouncade funktionen skapas **en enda gång**. Utan den skulle en ny funktion med en
  ny timer skapas vid varje rendering, och debounce skulle inte fungera.

**Exempel:** Användaren skriver "watch".

| Utan debounce                              | Med debounce     |
| ------------------------------------------ | ---------------- |
| 5 anrop: `w`, `wa`, `wat`, `watc`, `watch` | 1 anrop: `watch` |

Det här är en **prestandaoptimering**. Det blir färre nätverksanrop, mindre belastning på servern och mindre
risk att ett gammalt svar visas efter ett nyare.

---

## Felhantering med try...catch

### Var används try...catch?

Alla API-anrop görs inuti `useEffect` och är omslutna av `try...catch`:

| Fil               | Anrop                                                       |
| ----------------- | ----------------------------------------------------------- |
| `HomePage.jsx`    | Hämtning av produkter (alla, sökresultat eller en kategori) |
| `HomePage.jsx`    | Hämtning av kategorilistan                                  |
| `ProductPage.jsx` | Hämtning av en enskild produkt                              |

### Exempel från produktsidan

```js
useEffect(() => {
  async function fetchProduct() {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://dummyjson.com/products/${id}`);

      if (!response.ok) {
        throw new Error(`Servern svarade med felkod ${response.status}`);
      }

      const data = await response.json();
      setProduct(data);
    } catch (err) {
      console.error(err);
      setError("Kunde inte hämta produkten. Den kanske inte finns.");
    } finally {
      setIsLoading(false);
    }
  }

  fetchProduct();
}, [id]);
```

### Förklaring del för del

- **Async-funktion inuti `useEffect`.** `useEffect` kan inte själv vara `async`, eftersom den bara får
  returnera en städfunktion och inte ett Promise. Därför skapas funktionen `fetchProduct` inuti och anropas
  direkt.
- **`setIsLoading(true)` och `setError(null)`.** Laddningstexten visas, och ett eventuellt gammalt fel tas bort
  innan ett nytt anrop görs.
- **`try`.** Här görs själva anropet. Går allt bra omvandlas svaret till JSON och sparas i state med
  `setProduct`.
- **`if (!response.ok)`.** `fetch` räknar bara nätverksfel som fel. Ett svar som **404** (finns inte) eller
  **500** (serverfel) räknas som lyckat. Därför kontrolleras `response.ok`, och ett eget fel kastas med
  `throw`, så att det hamnar i `catch`.
- **`catch`.** Fångar alla fel: nätverksfel (till exempel ingen internetanslutning), HTTP-fel som vi kastar
  själva och fel om svaret inte är giltig JSON. Felet loggas med `console.error` för utvecklaren, och
  användaren får ett begripligt meddelande via `setError`.
- **`finally`.** Körs alltid, oavsett om det gick bra eller fel. Här stängs laddningstexten av, så att sidan
  aldrig fastnar på _Laddar …_.
- **`[id]`.** Beroendelistan gör att produkten hämtas igen om id:t i adressen ändras.

### Vad användaren ser

| Situation                                    | Vad som visas                                        |
| -------------------------------------------- | ---------------------------------------------------- |
| Data hämtas                                  | _Laddar produkter …_ / _Laddar produkt …_            |
| Ingen internetanslutning eller serverfel     | _Kunde inte hämta produkterna. Försök igen senare._  |
| Produkten finns inte (t.ex. `/produkt/9999`) | _Kunde inte hämta produkten. Den kanske inte finns._ |
| Sökningen gav inga träffar                   | _Inga produkter hittades._                           |

Om kategorilistan inte kan hämtas loggas felet, men butiken fungerar ändå. Rullgardinsmenyn visar då bara
_Alla kategorier_.

---

## Design och användarupplevelse

- **Stil:** klassisk och minimalistisk, med elfenbensvit bakgrund, svart text och guldfärgade detaljer.
- **Typsnitt:** _Cormorant Garamond_ (serif) i rubriker ger en elegant känsla, och _Jost_ i brödtexten är lätt
  att läsa. Typsnitten ligger i projektet via npm-paketen `@fontsource`, så inga externa anrop behövs.
- **Layout:** produkterna visas i ett CSS Grid som automatiskt anpassar antalet kolumner efter skärmens
  bredd.
- **Responsiv:** media queries anpassar sidhuvud, produktsida, sökfält och kundvagn för mobil och dator.
- **Tydlig navigering:** menyn finns på alla sidor, aktiv sida är markerad och antalet varor i kundvagnen syns
  alltid.
- **Prestanda:** produktbilderna laddas först när de syns på skärmen (`loading="lazy"`).
- **Tillgänglighet:** alla bilder har alt-text, och alla formulärfält har en kopplad `label`.

---

## Säkerhet

- **Skydd mot XSS:** React escapar all text automatiskt innan den visas. Data från API:t kan därför inte köras
  som kod på sidan. Projektet använder aldrig `dangerouslySetInnerHTML`.
- **Säkra sökord:** sökordet kodas med `encodeURIComponent` innan det läggs in i adressen till API:t, så att
  specialtecken inte kan ändra anropet.
- **Validering:** kassans fält är obligatoriska (`required`), så en order kan inte läggas utan namn och adress.
- **Inga känsliga uppgifter:** ingen riktig beställning eller betalning görs, och inga uppgifter skickas eller
  sparas.

---

## Begränsningar

- Produktnamn, beskrivningar och kategorinamn kommer från DummyJSON och är på **engelska**.
- Priserna anges i **US-dollar**, eftersom det är så API:t levererar dem.
- Kundvagnen sparas inte om man laddar om sidan.
- Beställningen skickas inte någonstans. Bekräftelsen är en simulering.

---

## Möjliga förbättringar

- Spara kundvagnen i `localStorage`, så att den finns kvar efter omladdning.
- Kunna ändra antal direkt i kundvagnen.
- Kombinera sökning och kategori samtidigt, samt sortering på pris.
- Visa priser i svenska kronor.
- Inloggning och orderhistorik med en riktig backend.
- Automatiska tester av komponenterna.
