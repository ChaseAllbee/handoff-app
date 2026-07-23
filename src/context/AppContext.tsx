import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Listing, TradeProposal } from "../types";
import { SEED_LISTINGS } from "../data/mockListings";
import { ME } from "../data/mockUsers";

const LISTINGS_KEY = "pta_listings";
const PROPOSALS_KEY = "pta_proposals";

function loadListings(): Listing[] {
  const raw = localStorage.getItem(LISTINGS_KEY);
  return raw ? JSON.parse(raw) : SEED_LISTINGS;
}

function loadProposals(): TradeProposal[] {
  const raw = localStorage.getItem(PROPOSALS_KEY);
  return raw ? JSON.parse(raw) : [];
}

interface AppState {
  currentUserId: string;
  listings: Listing[];
  proposals: TradeProposal[];
  addListing: (cardId: string, type: "have" | "want") => void;
  removeListing: (listingId: string) => void;
  proposeTrade: (
    toUserId: string,
    offeredCardIds: string[],
    requestedCardIds: string[]
  ) => void;
  respondToProposal: (proposalId: string, status: "accepted" | "declined") => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [listings, setListings] = useState<Listing[]>(loadListings);
  const [proposals, setProposals] = useState<TradeProposal[]>(loadProposals);

  useEffect(() => {
    localStorage.setItem(LISTINGS_KEY, JSON.stringify(listings));
  }, [listings]);

  useEffect(() => {
    localStorage.setItem(PROPOSALS_KEY, JSON.stringify(proposals));
  }, [proposals]);

  function addListing(cardId: string, type: "have" | "want") {
    setListings((prev) => [
      ...prev,
      { id: `l${Date.now()}`, userId: ME.id, cardId, type },
    ]);
  }

  function removeListing(listingId: string) {
    setListings((prev) => prev.filter((l) => l.id !== listingId));
  }

  function proposeTrade(
    toUserId: string,
    offeredCardIds: string[],
    requestedCardIds: string[]
  ) {
    setProposals((prev) => [
      ...prev,
      {
        id: `p${Date.now()}`,
        fromUserId: ME.id,
        toUserId,
        offeredCardIds,
        requestedCardIds,
        status: "pending",
      },
    ]);
  }

  function respondToProposal(proposalId: string, status: "accepted" | "declined") {
    setProposals((prev) =>
      prev.map((p) => (p.id === proposalId ? { ...p, status } : p))
    );
  }

  return (
    <AppContext.Provider
      value={{
        currentUserId: ME.id,
        listings,
        proposals,
        addListing,
        removeListing,
        proposeTrade,
        respondToProposal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
