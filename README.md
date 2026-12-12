# Maison Aurèle – React Webshop

Maison Aurèle är en webbshop byggd med **React** och **Vite**. Webbshoppen hämtar skönhetsprodukter från [DummyJSON](https://dummyjson.com/) och låter användaren utforska produkter, söka, läsa produktinformation, lägga produkter i kundvagnen och genomföra en simulerad beställning.

Projektet är utvecklat inom kurserna **Frontend Ramverk** och **JavaScript Avancerat** på YH-utbildningen Fullstackutvecklare.

## Funktioner

- **Produktlista:** Visar produkter från kategorin Beauty med bild, namn och pris.
- **Sökfunktion:** Sök efter produkter med debounce.
- **Produktsida:** Visar produktinformation och låter användaren välja antal.
- **Kundvagn:** Visar valda produkter, antal och totalsumma. Produkter kan tas bort.
- **Kassa:** Formulär för namn och adress.
- **Orderbekräftelse:** Visar en bekräftelse och tömmer kundvagnen. Beställningen är simulerad och ingen riktig betalning genomförs.
- **Felhantering:** Visar laddningsmeddelanden och hanterar fel vid API-anrop.

## Teknik

| Teknik       | Användning                            |
| ------------ | ------------------------------------- |
| React 19     | Komponenter och Hooks                 |
| Vite         | Utvecklingsserver och byggverktyg     |
| React Router | Navigering mellan sidor               |
| useState     | Hantering av komponenternas tillstånd |
| useEffect    | API-anrop och sidoeffekter            |
| useContext   | Delad kundvagn                        |
| Fetch API    | Hämtning av produkter                 |
| Async/await  | Asynkron JavaScript                   |
| CSS          | Design och responsiv layout           |

## Installation och start

**Förutsättningar:** Node.js 20 eller senare och npm.

1. Klona projektet:

```bash
git clone https://github.com/Mernaradi/maison-aurele.git
```

2. Gå till projektmappen:

```bash
cd maison-aurele
```

3. Installera beroenden:

```bash
npm install
```

4. Starta utvecklingsservern:

```bash
npm run dev
```

5. Öppna adressen som visas i terminalen, vanligtvis `http://localhost:5173`.

### Andra kommandon

| Kommando          | Funktion                             |
| ----------------- | ------------------------------------ |
| `npm run build`   | Bygger projektet för produktion      |
| `npm run preview` | Förhandsvisar produktionsbygget      |
| `npm run lint`    | Kontrollerar koden efter vanliga fel |

## Projektstruktur

```text
maison-aurele/
├── index.html
├── package.json
├── vite.config.js
├── public/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Header.jsx
    │   └── ProductCard.jsx
    ├── context/
    │   └── CartContext.jsx
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── ProductPage.jsx
    │   ├── CartPage.jsx
    │   └── CheckoutPage.jsx
    └── utils/
        ├── debounce.js
        └── formatPrice.js
```

Projektet är uppdelat i sidor, återanvändbara komponenter, gemensam kundvagnshantering och hjälpfunktioner.

## Navigering

React Router används för att navigera mellan webbshopens sidor.

| Adress         | Sida        |
| -------------- | ----------- |
| `/`            | Startsida   |
| `/produkt/:id` | Produktsida |
| `/varukorg`    | Kundvagn    |
| `/kassa`       | Kassa       |

## API

Produkter hämtas från DummyJSON med Fetch API.

- `GET /products/category/beauty?limit=0` – hämtar produkter inom Beauty.
- `GET /products/:id` – hämtar information om en specifik produkt.

Produkterna hämtas från API:t och sökningen filtrerar den hämtade produktlistan lokalt.

## Debounce

Debounce används i sökfunktionen för att vänta 500 millisekunder efter att användaren slutat skriva innan sökningen uppdateras.

Funktionen använder `setTimeout` och `clearTimeout` för att starta om väntetiden vid varje nytt tangenttryck. `useMemo` används för att återanvända debounce-funktionen mellan renderingar.

I detta projekt används debounce för att styra hur ofta den lokala filtreringen uppdateras. Den minskar inte antalet API-anrop eftersom produktlistan redan har hämtats.

## Felhantering med try...catch

API-anropen hanteras med `try...catch` i `useEffect`.

- `try` innehåller API-anropet och hanteringen av svaret.
- `response.ok` kontrollerar om servern svarat med en lyckad status.
- `catch` fångar fel och gör det möjligt att visa ett begripligt felmeddelande.
- `finally` avslutar laddningstillståndet oavsett om anropet lyckas eller misslyckas.

Detta gör att användaren får återkoppling om något går fel vid hämtning av produkter.

## Design och användarupplevelse

Maison Aurèle har en minimalistisk design med elfenbensvit bakgrund, mörk text och guldfärgade detaljer.

- Cormorant Garamond används i rubriker.
- Jost används i brödtext.
- CSS Grid och Flexbox används för layout.
- Media queries anpassar designen till olika skärmstorlekar.
- Produktbilder använder lazy loading.
- Bilder har alt-texter och formulärfält har kopplade etiketter.

## Begränsningar

- Produktinformationen kommer från DummyJSON och är på engelska.
- Priserna visas i amerikanska dollar.
- Kundvagnen sparas inte efter att sidan laddas om.
- Beställningen är simulerad och skickas inte till någon server.

## Möjliga förbättringar

- Spara kundvagnen i localStorage.
- Låta användaren ändra antal direkt i kundvagnen.
- Lägga till sortering av produkter.
- Visa priser i svenska kronor.
- Bygga en backend med riktiga beställningar och betalningar.
- Lägga till automatiserade tester.
