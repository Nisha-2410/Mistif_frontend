
# Mistif — Editorial Beauty-Tech Frontend

A from-scratch frontend for an AI skincare recommender. Mock data now, structured so a real backend drops in later by editing one service file.

## Brand & Design System

**Palette** (HSL tokens in `index.css`)
- Cream background `#FBF6F1`
- Blush surface `#F8E6E0`
- Rose primary `#D98C8C` / deep rose `#B5697A`
- Nude `#E9D2C5`, dusty pink `#C9A4A8`
- Ink (text) warm near-black `#2A1F22`, muted `#7A6A6E`
- Accent gold `#C9A86A` (used sparingly for match-score halos)

**Typography**
- Display: Fraunces (editorial serif) for hero, product names, section titles
- Body / UI: Inter for labels, paragraphs, buttons
- Tracking-wide uppercase eyebrows for section labels (editorial cue)

**Visual language**
- Soft radial blush gradients in page backgrounds
- Subtle glassmorphism on floating cards (backdrop-blur + 60% white)
- Generous whitespace, asymmetric editorial layouts (not grid-of-identical-cards)
- Rounded-2xl/3xl corners, layered soft shadows (`shadow-[0_20px_60px_-20px_rgba(181,105,122,0.25)]`)
- Hairline rose borders, no harsh dividers
- Micro-interactions: gentle hover lift, fade-in on scroll, shimmer on match-score ring

All tokens defined in `index.css` and `tailwind.config.ts`. No hardcoded colors in components.

## Information Architecture

```text
/                  Landing — hero + search + sample prompts + how it works
/results?q=...     Recommendation results + inline compare drawer
/compare?ids=...   Full side-by-side compare page
/discover          Swipe-to-refine taste mode
```

Persistent slim header with wordmark "Mistif" (serif) + nav (Discover, Compare). Footer is minimal: tagline + small links.

## Pages

### 1. Landing `/`
- **Hero**: oversized serif headline ("Skincare, intuitively understood."), soft blush gradient backdrop, subtle floating glass orb decor
- **Search**: large rounded search field as the dominant CTA, placeholder "Tell Mistif about your skin…"
- **Sample prompts**: 4 chip-style prompts ("gentle routine for sensitive, dehydrated skin", "non-comedogenic SPF for oily T-zone", etc.) that pre-fill the search
- **How it works**: 3 editorial steps with serif numerals, no boxy cards
- **Featured ingredients / philosophy strip**: horizontal soft scroll
- **Footer CTA**: "Try Discover mode" link to `/discover`

### 2. Results `/results`
- Sticky soft header showing the query and an "Edit query" inline edit
- **Top pick** rendered as a hero recommendation (larger, asymmetric layout, big match-score ring)
- **Ranked list** below as premium horizontal product cards: image, name, brand, match-score ring (animated fill), one-line "Why this fits you", expandable section with pros / cons / review summary
- Each card has: "Add to compare" (toggles a check) + "Quick compare" (opens drawer)
- **Compare drawer** (bottom dock): appears once 2+ items selected, slim glass bar with thumbnails + "Open full compare" button → `/compare?ids=…`
- Empty/loading: elegant shimmer skeletons matching card silhouettes (no spinners)

### 3. Compare
- **Drawer (inline)**: slide-up glass panel showing 2–3 products in compact columns — score, key actives, suited-for, price band
- **Full page `/compare`**: editorial side-by-side, up to 4 products
  - Sticky product header row (image + name + score)
  - Row groups: Match reasoning, Key ingredients, Best for, Avoid if, Texture/finish, Price, Review summary
  - Highlighted "best in row" cells with a subtle rose underline (no loud green badges)
  - Mobile: horizontal snap-scroll of columns

### 4. Discover `/discover` (swipe)
- Card-stack of curated products, one at a time, soft drop-shadow, drag-to-swipe
- Right = love, left = pass, up = save for later
- Shows ingredient highlights and a single sentence on why it might suit
- After ~8 swipes, a "Refine my recommendations" CTA jumps to `/results` with derived preferences in the query
- Designed restrained (no neon, no haptic-style flash) so it reads as editorial discovery, not Tinder

## Reusable Components

- `Header`, `Footer`, `Wordmark`
- `SearchField` (used in hero + results header)
- `PromptChip`
- `MatchScoreRing` (SVG, animated)
- `ProductCard` (variants: `hero`, `list`, `compact`, `swipe`)
- `ProsConsList`, `ReviewSummary`, `IngredientPill`
- `CompareDrawer`, `CompareTable`
- `SectionEyebrow`, `EditorialNumeral`
- `GlassPanel`, `GradientBackdrop`
- `SwipeDeck`, `SwipeCard`

## Data Layer (mock-now, backend-later)

- `src/data/products.ts` — ~16 curated skincare products with: id, name, brand, category, image, price, keyIngredients[], suitedFor[], avoidIf[], texture, reviewSummary, prosConsByPersona
- `src/services/recommend.ts` — single exported `getRecommendations(query: string): Promise<Recommendation[]>`
  - Today: parses query keywords, scores products against tags, returns ranked list with `matchScore`, `whyItFits`, `pros`, `cons` (200ms simulated latency)
  - Later: swap the body to `fetch(API_URL, …)` — component code unchanged
- `src/types/mistif.ts` — `Product`, `Recommendation`, `CompareSpec` interfaces
- Compare selection + Discover preferences held in lightweight Zustand-style React context (no extra deps; plain `useReducer` + context)

## Routing

Add routes to `src/App.tsx`: `/`, `/results`, `/compare`, `/discover` (above the catch-all). Replace `src/pages/Index.tsx` placeholder with the new landing page.

## Responsive

- Mobile-first; hero serif scales 4xl → 7xl
- Results list: single column mobile → asymmetric 12-col grid desktop
- Compare full page: column snap-scroll mobile → fixed 4-col desktop
- Drawer: full-width sheet on mobile, centered floating bar on desktop

## Out of Scope (intentionally cut)

- Cart, checkout, accounts, wishlists
- Reviews submission, ratings UI beyond summarization
- Any scraper / deal / playlist surfaces
- Dark mode (brand is light editorial only)

## Deliverables

A cohesive, presentation-ready React + Tailwind app: 4 routes, ~12 reusable components, design tokens, mock recommendation service with a clean swap point for the real backend, and curated product data for a convincing demo.
