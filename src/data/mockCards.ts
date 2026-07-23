import type { Card } from "../types";

// These IDs/fields match real pokemontcg.io cards exactly (same source as
// activeCardSource in cardSource.ts), so seeded demo listings keep resolving
// correctly once card search comes from the live API instead of this list.
// This file now serves as a small offline fallback catalog (used by getCard
// before a live search has cached a card, and by mockCardSource if swapped
// back in) rather than the primary source of card data.
export const CARDS: Card[] = [
  {
    id: "base1-58",
    name: "Pikachu",
    set: "Base",
    rarity: "Common",
    imageUrl: "https://images.pokemontcg.io/base1/58.png",
  },
  {
    id: "base1-4",
    name: "Charizard",
    set: "Base",
    rarity: "Rare Holo",
    imageUrl: "https://images.pokemontcg.io/base1/4.png",
  },
  {
    id: "base1-2",
    name: "Blastoise",
    set: "Base",
    rarity: "Rare Holo",
    imageUrl: "https://images.pokemontcg.io/base1/2.png",
  },
  {
    id: "base1-63",
    name: "Squirtle",
    set: "Base",
    rarity: "Common",
    imageUrl: "https://images.pokemontcg.io/base1/63.png",
  },
  {
    id: "base1-10",
    name: "Mewtwo",
    set: "Base",
    rarity: "Rare Holo",
    imageUrl: "https://images.pokemontcg.io/base1/10.png",
  },
  {
    id: "base2-27",
    name: "Snorlax",
    set: "Jungle",
    rarity: "Rare",
    imageUrl: "https://images.pokemontcg.io/base2/27.png",
  },
  {
    id: "base3-4",
    name: "Dragonite",
    set: "Fossil",
    rarity: "Rare Holo",
    imageUrl: "https://images.pokemontcg.io/base3/4.png",
  },
  {
    id: "basep-8",
    name: "Mew",
    set: "Wizards Black Star Promos",
    rarity: "Promo",
    imageUrl: "https://images.pokemontcg.io/basep/8.png",
  },
  {
    id: "neo2-13",
    name: "Umbreon",
    set: "Neo Discovery",
    rarity: "Rare Holo",
    imageUrl: "https://images.pokemontcg.io/neo2/13.png",
  },
];
