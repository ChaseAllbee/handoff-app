import type { Card } from "../types";
import { CARDS } from "./mockCards";

export interface CardSource {
  search(query: string): Promise<Card[]>;
}

export const mockCardSource: CardSource = {
  async search(query) {
    const q = query.trim().toLowerCase();
    if (!q) return CARDS;
    return CARDS.filter((c) => c.name.toLowerCase().includes(q));
  },
};

interface PokemonTcgApiCard {
  id: string;
  name: string;
  rarity?: string;
  set: { name: string };
  images?: { small?: string; large?: string };
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// pokemontcg.io's free tier is flaky — it intermittently 500s on otherwise
// valid requests. Retry a couple of times with backoff before giving up,
// since a retry usually just works.
const MAX_ATTEMPTS = 3;

export const pokemonTcgApiSource: CardSource = {
  async search(query) {
    const q = query.trim();
    if (!q) return [];
    const url = `https://api.pokemontcg.io/v2/cards?q=${encodeURIComponent(
      `name:${q}*`
    )}&pageSize=25&orderBy=name`;

    let lastError: unknown;
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      try {
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`pokemontcg.io request failed: ${res.status}`);
        }
        const body: { data: PokemonTcgApiCard[] } = await res.json();
        return body.data.map((c) => ({
          id: c.id,
          name: c.name,
          set: c.set.name,
          rarity: c.rarity ?? "Unknown",
          imageUrl: c.images?.small,
        }));
      } catch (err) {
        lastError = err;
        if (attempt < MAX_ATTEMPTS) await sleep(attempt * 400);
      }
    }
    throw lastError;
  },
};

// Single swap point — point this at whichever CardSource should back
// card search everywhere in the app (Browse, My Listings). Swap back to
// mockCardSource, or point at a future in-house source, by changing this line.
export const activeCardSource: CardSource = pokemonTcgApiSource;
