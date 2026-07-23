Here's a context summary to paste into your new Claude Code session:

Here's the full context — copy/paste this into your new Claude Code session in VS Code:

---

# Pokemon Card Trading App — Context Handoff

## What this is
A proof-of-concept marketplace app for Pokemon card collectors to list cards they have/want and propose trades with other users. Frontend-only, no backend yet — this is intentional, backend/auth/database integration comes later.

Location: `C:\Users\chase\OneDrive\Desktop\pokemon-trade-app`

## Key decisions made so far
- **Web app, not native** — chosen to validate the idea fast before dealing with app store overhead. React Native port is a possible future step once there's real usage and push notifications become valuable.
- **Marketplace model** (not swipe/algorithmic matching) — list a card you have, list a card you want, search, propose a trade.
- **Frontend-only for now** — no backend, no auth, no real database. State lives in React context and persists via `localStorage` so a page refresh doesn't wipe test data.
- **Sparse/minimal styling on purpose** — plain borders, no colors or branding, because this will eventually be re-skinned with an internal design component library. Don't invest in visual polish yet.
- Card reference data is mocked locally for now, but for real card data later, the pokemontcg.io API (https://pokemontcg.io/) is a free, complete database worth integrating instead of maintaining card data by hand.

## Stack
- Vite + React + TypeScript (scaffolded via `npm create vite@latest`)
- No router (just tab-based state in `App.tsx`), no state library (React Context + `useState`), no CSS framework

## Current file structure
```
src/
  types.ts                    Card, User, Listing, TradeProposal interfaces
  data/
    mockCards.ts              ~18 hardcoded Pokemon cards (name/set/rarity)
    mockUsers.ts              ME ("You") + 4 fake other traders
    mockListings.ts           Seeded have/want listings for the fake traders
    helpers.ts                getCard(id), getUser(id) lookups
  context/
    AppContext.tsx            Global state: listings, proposals, current user.
                               Exposes addListing, removeListing, proposeTrade,
                               respondToProposal. Persists to localStorage.
  components/
    CardChip.tsx               Small display of a card (name/set/rarity)
    Nav.tsx                    Tab nav (Browse / My Listings / Trades)
    ProposeTradeModal.tsx       Modal: pick your "have" cards to offer in
                                exchange for a specific requested card
  pages/
    BrowsePage.tsx              Search cards, see who has/wants each, propose
                                trade button on "have" listings
    MyListingsPage.tsx          Add/remove your own have/want listings
    TradesPage.tsx              Incoming (accept/decline), Sent, and History
                                proposal lists
  App.tsx / App.css / index.css   Shell + minimal styling
```

## Data model
- `Listing`: `{ id, userId, cardId, type: "have" | "want" }`
- `TradeProposal`: `{ id, fromUserId, toUserId, offeredCardIds[], requestedCardIds[], status: "pending" | "accepted" | "declined" }`
- Current user is always hardcoded as `ME` (`id: "me"`, no real auth yet)

## What's verified working (tested in browser)
- Browse → search → see seeded traders' have/want listings
- My Listings → add a card to "have"
- Browse → propose trade (select your cards to offer) → modal submits
- Trades tab → shows the sent proposal with correct cards/users/status

## Known gaps / open questions to raise with the user
1. Should a trade proposal support requesting **multiple** cards at once (currently only one requested card per proposal, since it's initiated from a single Browse listing)?
2. Should accepting a trade actually **remove/transfer** the traded listings, or just flip status to "accepted" (current behavior — no listing mutation)?
3. No real auth/multi-user — everything is from "me"'s perspective locally. Backend + real accounts is deliberately deferred.
4. Card data is hand-typed mock data — swap for pokemontcg.io API when ready for real card coverage/images.
5. Dev server launch config was added to the *parent* directory's `.claude/launch.json`, not inside `pokemon-trade-app` itself — in the new session you'll probably just run `npm run dev` directly instead.

## User background
Frontend dev, knows React well, limited backend experience. Prefers being asked before big architecture decisions get baked in (web vs native, backend stack, design treatment were all explicitly discussed before building).

---

I also saved this as a file if you'd rather reference it than paste the whole thing: [context-handoff.md](C:\Users\chase\AppData\Local\Temp\claude\C--Users-chase-OneDrive-Desktop-peaks\096dc1f3-9192-4556-846a-fc7aa9790410\scratchpad\context-handoff.md)