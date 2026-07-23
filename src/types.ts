export interface Card {
  id: string;
  name: string;
  set: string;
  rarity: string;
  imageUrl?: string;
}

export interface User {
  id: string;
  username: string;
}

export interface Listing {
  id: string;
  userId: string;
  cardId: string;
  type: "have" | "want";
}

export interface TradeProposal {
  id: string;
  fromUserId: string;
  toUserId: string;
  offeredCardIds: string[];
  requestedCardIds: string[];
  status: "pending" | "accepted" | "declined";
}
