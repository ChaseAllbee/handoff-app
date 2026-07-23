import type { Listing } from "../types";

// Seed data for other traders so Browse/Search has real matches from the start.
// The current user ("me") starts with no listings and adds their own via My Listings.
export const SEED_LISTINGS: Listing[] = [
  { id: "l1", userId: "u1", cardId: "base1-4", type: "have" }, // ashk has Charizard
  { id: "l2", userId: "u1", cardId: "base1-63", type: "want" }, // ashk wants Squirtle
  { id: "l3", userId: "u2", cardId: "base1-2", type: "have" }, // mistyriver has Blastoise
  { id: "l4", userId: "u2", cardId: "base1-58", type: "want" }, // mistyriver wants Pikachu
  { id: "l5", userId: "u3", cardId: "base2-27", type: "have" }, // brock has Snorlax
  { id: "l6", userId: "u3", cardId: "base3-4", type: "have" }, // brock has Dragonite
  { id: "l7", userId: "u3", cardId: "basep-8", type: "want" }, // brock wants Mew
  { id: "l8", userId: "u4", cardId: "base1-10", type: "have" }, // jesse has Mewtwo
  { id: "l9", userId: "u4", cardId: "neo2-13", type: "have" }, // jesse has Umbreon
  { id: "l10", userId: "u4", cardId: "base1-4", type: "want" }, // jesse wants Charizard
];
