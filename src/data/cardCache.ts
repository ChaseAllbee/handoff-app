import type { Card } from "../types";

// Cards resolved from an async CardSource (e.g. the live pokemontcg.io API)
// aren't in the local mock catalog, so helpers.getCard needs somewhere to
// look them up synchronously after a search brings them in.
const cache = new Map<string, Card>();

export function cacheCards(cards: Card[]) {
  for (const card of cards) cache.set(card.id, card);
}

export function getCachedCard(cardId: string): Card | undefined {
  return cache.get(cardId);
}
