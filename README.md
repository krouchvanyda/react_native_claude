# ShopVibe

A mobile e-commerce + social/recipe discovery app built with **React Native
0.74.6** (CLI, not Expo) in **JavaScript**. There is no custom backend — the
app talks directly to the public [DummyJSON](https://dummyjson.com) REST API as
its permanent data source. Cart and auth state live in **in-memory Redux only**
and intentionally reset on app restart.

Visual identity follows [DESIGN.md](DESIGN.md) — the "ShopVibe Glassmorphism"
system (deep Fidelity Indigo `#3525cd`, frosted glass cards, soft tinted indigo
shadows, atmospheric color blobs, Inter type scale).

## Getting started

```bash
npm install
# iOS only:
cd ios && pod install && cd ..

npm start            # Metro bundler
npm run android      # build + run on Android emulator/device
npm run ios          # build + run on iOS simulator
```

Log in with the seeded DummyJSON demo account (prefilled on the login screen):

```
username: emilys
password: emilyspass
```

## Module layout (`/src`)

Each feature module is self-contained (`screens/`, `components/`, and a Redux
slice where relevant). The only shared/cross-cutting code lives in `common/`;
feature modules never import each other except through `common`.

| Module          | Responsibility |
| --------------- | -------------- |
| `auth`          | Login (React Hook Form) + decorative social buttons; `authSlice` |
| `home`          | Trending products rail + community feed (two independent sections) |
| `catalog`       | Category browse + search, shared product grid |
| `productDetail` | Product detail + reviews |
| `cart`          | Local cart (`cartSlice`) with totals + mocked checkout |
| `profile`       | User profile + reusable `UserHeader` (also used on Home) |
| `recipes`       | Recipe browse/detail + ingredient→product suggestions |
| `common`        | Axios client, theme tokens, Redux store, navigation shell, shared UI |

### Navigation

```
RootStack
├── Login                         (unauthenticated)
└── (authenticated)
    ├── MainTabs
    │   ├── Home
    │   ├── Catalog  -> CatalogStack (Categories -> SearchResults)
    │   ├── Recipes
    │   ├── Cart      (tab badge = cart item count)
    │   └── Profile
    ├── ProductDetail             (stack screen over tabs)
    └── RecipeDetail              (stack screen over tabs)
```

Auth vs. app is gated on `auth.token` in Redux.

### Shared theme (`common/theme/`)

`colors.js`, `spacing.js`, `typography.js`, `radius.js` are built directly from
`DESIGN.md`'s frontmatter and are the single source of truth for styling.
`index.js` also exposes `glassCard` and `softShadow` helpers. Every module
styles itself from these tokens — no hardcoded colors/sizes per screen.

> Note: real 20px backdrop blur and the Inter font file require native bits
> (a blur view dependency / font asset linking) that are out of scope for this
> scaffold. Glass is approximated with semi-transparent fills + the design's 1px
> border + soft tinted shadow; typography falls back to the system sans while
> keeping the exact sizes/weights/tracking. Both are noted inline in the theme.

## DummyJSON endpoints by module

| Module          | Endpoints |
| --------------- | --------- |
| `auth`          | `POST /auth/login`, `GET /auth/me` |
| `home`          | `GET /products?limit=10`, `GET /posts` |
| `catalog`       | `GET /products/categories`, `GET /products/category/{category}`, `GET /products/search?q=` |
| `productDetail` | `GET /products/{id}`, `GET /comments` |
| `cart`          | none — local Redux only (DummyJSON `/carts` is **not** the source of truth) |
| `profile`       | `GET /users/{id}` (plus the `/auth/me` result) |
| `recipes`       | `GET /recipes`, `GET /recipes/{id}`, `GET /products/search?q={term}` (per ingredient) |

`common/api/apiClient.js` is the only place the base URL is configured and the
only module that performs network calls directly.

## ⚠️ Known data-modeling simplifications

DummyJSON is fake data with no real relational links. Two features fabricate a
relationship that does **not** exist — do not mistake them for real data later:

1. **Reviews are general comments.** The product detail "Reviews" section is
   populated from `GET /comments` with **no filtering by product**. DummyJSON
   has no product↔comment relationship; this is cosmetic social proof only.
   See [ReviewsList.js](src/productDetail/components/ReviewsList.js).

2. **Ingredient suggestions are keyword matches.** Recipe ingredients are
   reduced to a keyword (quantities/units stripped, last 1–2 significant words
   kept) and run through `GET /products/search`. Any "Buy this ingredient"
   result is a fuzzy text match, **not** a real recipe↔product link. See
   [matchIngredientToProduct.js](src/recipes/utils/matchIngredientToProduct.js).

## Constraints (per project spec)

- JavaScript, not TypeScript · React Navigation · Redux Toolkit · Axios · React
  Hook Form
- No secure storage / no local persistence — token + cart are in-memory only
- No real-time/WebSocket layer — DummyJSON is REST-only
- Open-source dependencies only
