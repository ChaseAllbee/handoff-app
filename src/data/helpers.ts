import { CARDS } from "./mockCards";
import { ALL_USERS } from "./mockUsers";
import { getCachedCard } from "./cardCache";

export function getCard(cardId: string) {
  return getCachedCard(cardId) ?? CARDS.find((c) => c.id === cardId);
}

export function getUser(userId: string) {
  return ALL_USERS.find((u) => u.id === userId);
}
