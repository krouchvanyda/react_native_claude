# ShopVibe — Claude Code Prompt: Full App Scaffold (DummyJSON-backed)

I'm building "ShopVibe," a mobile e-commerce + social/recipe discovery app.
There is no custom backend — the app talks directly to the public DummyJSON
API (https://dummyjson.com) as its permanent data source. This is a single
React Native codebase; there is no separate backend session.

## STACK / CONSTRAINTS (do not deviate without asking me first)
- React Native 0.74.6, JavaScript (not TypeScript)
- Open-source dependencies only — no commercial SDKs or paid packages
- Navigation: React Navigation
- State management: Redux Toolkit
- HTTP client: Axios, wrapped in a single shared API client module
- Forms: React Hook Form
- No secure storage library (no react-native-keychain) — auth token lives in
  Redux state only, in memory
- No local persistence library (no mmkv/AsyncStorage) — cart and session
  state are in-memory only and intentionally reset on app restart
- No real-time/WebSocket layer of any kind — DummyJSON is REST-only

## ARCHITECTURE CONTEXT
DummyJSON is a public fake-data REST API with no real backend behind it.
Auth tokens from `/auth/login` are demo tokens with no real security value.
Writes to DummyJSON (e.g. `/carts/add`, `/products/add`) are accepted by the
API but are not actually persisted server-side — so this app's cart is
authoritative in local Redux state, not on the server. There is exactly one
network hop: the app talks directly to DummyJSON over REST.

## ARCHITECTURE DIAGRAM

```mermaid
flowchart LR
    subgraph App["React Native App (this task)"]
        Auth[auth]
        Home[home]
        Catalog[catalog]
        ProductDetail[productDetail]
        Cart[cart]
        Profile[profile]
        Recipes[recipes]
        Common[common\nAxios client + nav shell + theme]
    end

    DummyJSON[("dummyjson.com\nREST API")]

    Auth --> Common
    Home --> Common
    Catalog --> Common
    ProductDetail --> Common
    Cart --> Common
    Profile --> Common
    Recipes --> Common

    Common -- "REST (no JWT refresh,\ntoken in Redux only)" --> DummyJSON
```

- Single hop, REST only — no real-time layer, no backend repo.
- `common` is the only module that talks to the network directly; every
  feature module calls through it.
- `cart` reads/writes Redux state locally; any DummyJSON cart endpoints are
  used only for optional demo seeding, never as the source of truth.

## Project Architecture

```
ShopVibe/
├── android/
├── ios/
├── src/
│   ├── auth/
│   │   ├── screens/
│   │   │   ├── LoginScreen.js
│   │   │   ├── SignUpScreen.js          // Stitch: sign_up_auth_module
│   │   │   └── ForgotPasswordScreen.js  // Stitch: forgot_password_auth_module
│   │   ├── components/
│   │   │   └── SocialLoginButtons.js
│   │   └── authSlice.js
│   ├── home/
│   │   ├── screens/
│   │   │   ├── HomeScreen.js
│   │   │   └── PostDetailScreen.js      // Stitch: post_detail_posts_module
│   │   └── components/
│   │       ├── TrendingProductsRail.js
│   │       └── CommunityFeedList.js
│   ├── catalog/
│   │   ├── screens/
│   │   │   ├── CategoryListScreen.js
│   │   │   └── SearchResultsScreen.js
│   │   └── components/
│   │       ├── ProductGridItem.js       // grid card (explore/beauty style)
│   │       └── ProductListCard.js       // list card (search-results style)
│   ├── productDetail/
│   │   ├── screens/
│   │   │   └── ProductDetailScreen.js
│   │   └── components/
│   │       └── ReviewsList.js
│   ├── cart/
│   │   ├── screens/
│   │   │   ├── CartScreen.js
│   │   │   └── CheckoutScreen.js        // Stitch: checkout_overview_carts_module
│   │   ├── components/
│   │   │   └── CartItemRow.js
│   │   └── cartSlice.js
│   ├── profile/
│   │   ├── screens/
│   │   │   ├── ProfileScreen.js
│   │   │   ├── OrderHistoryScreen.js    // Stitch: order_history_users_module
│   │   │   └── SettingsScreen.js        // Stitch: settings_users_module
│   │   └── components/
│   │       └── UserHeader.js
│   ├── recipes/
│   │   ├── screens/
│   │   │   ├── RecipeListScreen.js
│   │   │   ├── RecipeDetailScreen.js
│   │   │   └── ShopIngredientsScreen.js // Stitch: refined_shop_ingredients_recipes_module
│   │   ├── components/
│   │   │   └── IngredientSuggestionCard.js
│   │   └── utils/
│   │       └── matchIngredientToProduct.js
│   └── common/
│       ├── api/
│       │   └── apiClient.js        // Axios instance, DummyJSON base URL
│       ├── navigation/
│       │   └── AppNavigator.js     // Tab + stack structure
│       ├── components/             // shared UI (AppHeader, GlassCard, Screen,
│       │                           //   PrimaryButton, SearchPill, SectionHeading,
│       │                           //   StateViews)
│       ├── hooks/
│       │   └── useFetch.js         // loading/error/retry helper
│       ├── theme/
│       │   ├── colors.js
│       │   ├── spacing.js
│       │   ├── typography.js
│       │   ├── radius.js
│       │   └── index.js            // glassCard + softShadow helpers
│       └── store/
│           └── store.js            // Redux Toolkit store setup
├── App.js
├── index.js
├── package.json
└── README.md
```

- Each feature module is self-contained: its own `screens/`, `components/`,
  and (where relevant) its own Redux slice — no cross-module imports except
  through `common`.
- `common/theme/` is the single source of truth for colors, spacing, type,
  and radius — every module styles itself by importing from here, not by
  hardcoding values.
- `common/api/apiClient.js` is the only place the DummyJSON base URL is
  configured; feature modules call through it rather than using `axios`
  directly.

## TASK
Build a full working first version of the app — real DummyJSON API calls
wired into each screen, with a distinct visual identity applied now (not
generic/unstyled). Modules:

1. **auth** — Login screen with DummyJSON's seeded test credentials
   (`POST https://dummyjson.com/auth/login`), plus decorative (non-functional)
   social login buttons for visual completeness. On success, store the
   returned token and user object in Redux. `GET /auth/me` used to rehydrate
   user info when needed.
2. **home** — Two **distinct, non-interleaved** sections on one screen:
   a horizontal-scroll "Trending Products" rail (`GET /products`, e.g.
   first 10) and a separate vertical "Community Feed" list below it
   (`GET /posts`). Each section fetches and renders independently.
3. **catalog** — Category browse (`GET /products/categories` for the list,
   `GET /products/category/{category}` for results) and Search
   (`GET /products/search?q=`), with a product grid/list view shared between
   both.
4. **productDetail** — Product detail screen (`GET /products/{id}`) showing
   images, price, rating, description, plus a "Reviews" section populated
   from `GET /comments` — shown as general reviews with no attempt to filter
   by product (DummyJSON has no real product↔comment relationship; treat
   this as cosmetic social proof only, and you can note that in a code
   comment so it's not mistaken for real filtering later).
5. **cart** — Cart screen backed entirely by a Redux slice (add/remove/update
   quantity, computed subtotal/total). DummyJSON's `/carts` endpoints are not
   the source of truth — local Redux state is. Include an order summary view
   before a (mocked, no-op) checkout confirmation.
6. **profile** — Displays the logged-in user's info (`GET /users/{id}` or the
   `/auth/me` result) as a header component reused across screens (e.g. Home
   header), plus a basic profile screen.
7. **recipes** — Recipe browse (`GET /recipes`) and Recipe detail
   (`GET /recipes/{id}`) showing ingredients, instructions, prep time,
   difficulty, and cuisine type. On the detail screen, implement the
   ingredient-to-product suggestion feature: split each ingredient string
   into keyword terms (strip quantities/units with a simple heuristic, e.g.
   take the last 1-2 significant words), then call
   `GET /products/search?q={term}` per ingredient and show any matching
   products as "Buy this ingredient" suggestion cards. This is a simple
   keyword match, not a real data relationship — note that in a comment.
8. **common** — Axios instance configured with the DummyJSON base URL, a
   shared theme module (see Design System below), and the React Navigation
   shell (tab and/or stack structure) wiring all screens together.

## ADDITIONAL SCREENS (from `stitch_digital_storefront_design/`)
These extend the 8 core modules to match the Stitch reference designs. Each is
wired to a real (or plausibly-real) DummyJSON endpoint where one exists, reuses
`common/theme` + shared components, and adds NO new dependencies.

9.  **auth › SignUpScreen** (`sign_up_auth_module`) — React Hook Form create-
    account form + Terms checkbox. `POST /users/add` (DummyJSON does not persist
    new users, so the account can't log in afterwards — realistic flow over a
    fake endpoint). Reached from Login → "Sign up for free".
10. **auth › ForgotPasswordScreen** (`forgot_password_auth_module`) — email
    field + confirmation. Decorative/no-op (DummyJSON has no reset endpoint).
    Reached from Login → "Forgot Password?".
11. **home › PostDetailScreen** (`post_detail_posts_module`) — `GET /posts/{id}`
    plus `GET /posts/{id}/comments`. UNLIKE the cosmetic product reviews, these
    comments are a REAL DummyJSON relationship (they belong to the post).
    Reached by tapping a Community Feed card.
12. **cart › CheckoutScreen** (`checkout_overview_carts_module`) — shipping /
    payment / review-items / totals overview from the local cart, then a MOCKED
    "Place Order". Estimated tax is cosmetic. Reached from Cart → "Checkout".
13. **profile › OrderHistoryScreen** (`order_history_users_module`) —
    `GET /carts/user/{id}`; the user's carts are shown as past "orders". The
    Active/Completed/Cancelled tabs are cosmetic buckets (carts have no status).
    Reached from Profile menu → "Order History".
14. **profile › SettingsScreen** (`settings_users_module`) — account / security /
    notifications / appearance toggles (decorative local state) + Sign Out.
    Reached from Profile → ☰.
15. **recipes › ShopIngredientsScreen** (`refined_shop_ingredients_recipes_module`)
    — keyword-searches a product per ingredient (`GET /products/search`), with a
    checklist to add selected products to the cart. Same keyword match as the
    ingredient suggestion cards (NOT a real recipe↔product link). Reached from
    Recipe Detail → "Shop All Ingredients".

Catalog's shared results screen (`SearchResultsScreen`) now supports BOTH Stitch
product layouts via a grid/list toggle: a 2-col grid (`explore`/`beauty` style,
`ProductGridItem`) and a vertical list (`search-results` style, `ProductListCard`).

Tab bar: Home · **Shop** (Catalog) · Recipes · Cart · Profile. Detail/secondary
screens (ProductDetail, RecipeDetail, PostDetail, Checkout, OrderHistory,
Settings, ShopIngredients) are stack screens over the tabs; SignUp/ForgotPassword
are stack screens in the unauthenticated branch.

## DESIGN SYSTEM (apply now, not a later pass)
**Source of truth: [DESIGN.md](DESIGN.md).** Use the tokens and guidance in
`DESIGN.md` (the "ShopVibe Glassmorphism" system) as the authoritative design
spec for all visual work. Build `common/theme/` (colors, spacing, typography,
radius) directly from its frontmatter values, and follow its Brand & Style,
Colors, Typography, Layout & Spacing, Elevation & Depth, Shapes, and
Components sections. The notes below are a high-level summary; where they
differ from `DESIGN.md`, `DESIGN.md` wins.

- Primary color: deep "Fidelity" Indigo (`#3525cd`), per `DESIGN.md`
- Aesthetic: Modern Glassmorphic — frosted glass cards (`glass-bg`,
  ~20px backdrop blur, 1px `#d8e3fb` border), soft tinted indigo shadows
  (`0px 4px 24px rgba(79,70,229,0.08)`), and atmospheric color blobs on an
  off-white/blue surface (`#f9f9ff`)
- Typography: **Inter** throughout, hierarchy via weight + tight letter
  spacing (see `DESIGN.md` type scale)
- Original brief (still valid where DESIGN.md is silent):
- Primary color: a vibrant indigo (you choose the exact hex, aim for a rich,
  saturated indigo — not a muted/desaturated one)
- Soft, rounded UI elements throughout (cards, buttons, inputs — generous
  border-radius, no sharp corners as the default)
- High legibility: clear type hierarchy, sufficient contrast, comfortable
  spacing — avoid cramped layouts
- Overall feel should read as modern and trustworthy, not generic/default
  React Native styling — build a small shared theme/constants file
  (colors, spacing scale, type scale, radius scale) and use it consistently
  across all modules rather than hardcoding styles per-screen

## REQUIREMENTS
- Set up the project with React Native CLI (not Expo), matching RN 0.74.6
- Create a clear folder-per-module structure under `/src` (e.g. `src/auth`,
  `src/home`, `src/catalog`, etc.), each with its own `screens/`,
  `components/`, and a Redux slice where relevant
- Wire up React Navigation with a structure that gets you from Login →
  authenticated app shell (tabs for Home / Catalog / Recipes / Cart /
  Profile, or similar) → each screen, including Product Detail and Recipe
  Detail as stack screens reachable from their respective lists
- Implement real network calls for every endpoint listed above — loading
  states and basic error handling (e.g. a simple error message + retry) are
  expected, not just happy-path UI
- Cart logic should be fully functional locally (add/remove/update quantity,
  totals) even though it doesn't persist across restarts
- Add a root README section (or short file) listing the module layout, which
  DummyJSON endpoints each module uses, and a clear note on the two known
  data-modeling simplifications (comments-as-general-reviews, and
  keyword-matched ingredient suggestions) so they're never mistaken for real
  relational data later
- Ask me before adding any dependency not listed above

Before writing code, give me a short plan of the folder structure,
navigation hierarchy, and the shared theme/constants structure you intend to
create, and wait for my go-ahead.
