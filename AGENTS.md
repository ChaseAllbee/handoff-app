# pokemon-trade-app

A proof-of-concept marketplace app for Pokemon card collectors: list cards
you have/want, search the catalog, propose trades with other users.

## Stage & scope

Frontend-only, intentionally. No backend, no auth, no real database yet —
this is being validated as an idea first. Do not add a backend, auth, or a
database unless explicitly asked; these are deliberately deferred, not
forgotten.

## Stack & conventions

- Vite + React + TypeScript. Functional components, named exports.
- No router — navigation is tab-based state in `App.tsx` (`Nav.tsx` /
  `Page` union type).
- No state management library — global state is React Context
  (`src/context/AppContext.tsx`) plus `useState`. Don't introduce Redux/
  Zustand/etc. without discussing it first.
- No CSS framework. Styling is deliberately sparse (plain borders, no
  color/branding) because the app will eventually be re-skinned with an
  internal design component library — don't add visual polish, themes, or
  a component library on your own initiative.
- Linting: `oxlint` (`npm run lint`). Typecheck: `npx tsc -b`. Dev server:
  `npm run dev` (Vite, default port 5173).

## Architecture

```
src/
  types.ts                    Card, User, Listing, TradeProposal
  data/
    cardSource.ts              CardSource interface + implementations.
                                activeCardSource is the single swap point
                                for where card data comes from — see below.
    cardCache.ts                In-memory cache of cards resolved via async
                                search, so components can look them up
                                synchronously.
    mockCards.ts                Small offline fallback catalog + seed data
                                for the demo trader listings. IDs match real
                                pokemontcg.io card IDs (see gotcha below).
    mockUsers.ts                ME ("You") + 4 fake demo traders.
    mockListings.ts             Seed have/want listings for the fake traders.
    helpers.ts                  getCard(id) (cache -> mockCards fallback),
                                getUser(id).
  context/
    AppContext.tsx              Global state: listings, proposals, current
                                user. addListing, removeListing, proposeTrade,
                                respondToProposal. Persists to localStorage.
  components/
    CardChip.tsx                 Card display (image if present, name/set/
                                 rarity).
    Nav.tsx                      Tab nav (Browse / My Listings / Trades).
    ProposeTradeModal.tsx         Modal: multi-select cards to offer AND
                                 multi-select cards to request, then submit.
  pages/
    BrowsePage.tsx                Live async card search, shows who has/
                                 wants each result, propose-trade entry point.
    MyListingsPage.tsx            Live async card search to add your own
                                 have/want listings.
    TradesPage.tsx                 Incoming (accept/decline), Sent, History.
```

## Data model

- `Card { id, name, set, rarity, imageUrl? }`
- `Listing { id, userId, cardId, type: "have" | "want" }`
- `TradeProposal { id, fromUserId, toUserId, offeredCardIds[], requestedCardIds[], status: "pending" | "accepted" | "declined" }`
- Current user is always hardcoded as `ME` (`id: "me"`) — no real auth.

## Card data source — designed to be swapped

`src/data/cardSource.ts` exports a `CardSource` interface
(`search(query): Promise<Card[]>`) with two implementations:
`pokemonTcgApiSource` (live, hits `api.pokemontcg.io`) and `mockCardSource`
(local catalog). `activeCardSource` is the one line that decides which
implementation the app actually uses (Browse and My Listings both consume
`activeCardSource`, not a specific implementation directly). When
replacing the card data source (e.g. a proprietary catalog/DB later),
implement `CardSource` and repoint `activeCardSource` — no other file
should need to change.

`pokemonTcgApiSource.search` retries transient failures (their free API
intermittently 500s) up to 3 times with backoff before surfacing an error.

**Gotcha:** the demo seed listings (`mockListings.ts`) reference specific
card IDs, and Browse matches a searched card to a listing by exact
`listing.cardId === card.id`. If card IDs in seed/mock data don't match
what the active `CardSource` actually returns for that card, matches
silently disappear (no error — "Propose Trade" just never shows). When
`activeCardSource` is `pokemonTcgApiSource`, seed data must use real
pokemontcg.io IDs (e.g. `"base1-4"` for the Base Set Charizard), not
arbitrary mock IDs. If you swap `activeCardSource` to a different
implementation, the seed data's card IDs must be updated to match IDs
that implementation actually returns.

## Open decisions (don't assume — ask)

- **Accept behavior**: `respondToProposal` currently only flips a
  proposal's `status` to `"accepted"`; no listings are removed or
  transferred. Whether accepting a trade should mutate listings is an
  open product question — don't implement listing mutation on accept
  without confirming first.
- **Auth/backend**: deliberately out of scope for now; don't add without
  being asked.
- User has said they intend to replace the card data source again later
  (see "Card data source" above) — keep that swap point clean.
