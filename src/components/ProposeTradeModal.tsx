import { useState } from "react";
import { useApp } from "../context/AppContext";
import { getCard, getUser } from "../data/helpers";
import { CardChip } from "./CardChip";

export function ProposeTradeModal({
  targetUserId,
  initialRequestedCardId,
  onClose,
}: {
  targetUserId: string;
  initialRequestedCardId: string;
  onClose: () => void;
}) {
  const { currentUserId, listings, proposeTrade } = useApp();
  const [offeredCardIds, setOfferedCardIds] = useState<string[]>([]);
  const [requestedCardIds, setRequestedCardIds] = useState<string[]>([
    initialRequestedCardId,
  ]);

  const targetUser = getUser(targetUserId);
  const myHaves = listings.filter(
    (l) => l.userId === currentUserId && l.type === "have"
  );
  const theirHaves = listings.filter(
    (l) => l.userId === targetUserId && l.type === "have"
  );

  function toggleOffered(cardId: string) {
    setOfferedCardIds((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  }

  function toggleRequested(cardId: string) {
    setRequestedCardIds((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  }

  function handleSubmit() {
    proposeTrade(targetUserId, offeredCardIds, requestedCardIds);
    onClose();
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Propose Trade with {targetUser?.username}</h3>

        <p>Request from their "have" list:</p>
        <ul className="select-list">
          {theirHaves.map((listing) => {
            const card = getCard(listing.cardId);
            if (!card) return null;
            return (
              <li key={listing.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={requestedCardIds.includes(card.id)}
                    onChange={() => toggleRequested(card.id)}
                  />
                  <CardChip card={card} />
                </label>
              </li>
            );
          })}
        </ul>

        <p>Offer from your "have" list:</p>
        {myHaves.length === 0 && (
          <p className="empty-note">
            You have no cards listed yet. Add some in "My Listings" first.
          </p>
        )}
        <ul className="select-list">
          {myHaves.map((listing) => {
            const card = getCard(listing.cardId);
            if (!card) return null;
            return (
              <li key={listing.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={offeredCardIds.includes(card.id)}
                    onChange={() => toggleOffered(card.id)}
                  />
                  <CardChip card={card} />
                </label>
              </li>
            );
          })}
        </ul>

        <div className="modal-actions">
          <button onClick={onClose}>Cancel</button>
          <button
            disabled={offeredCardIds.length === 0 || requestedCardIds.length === 0}
            onClick={handleSubmit}
          >
            Send Proposal
          </button>
        </div>
      </div>
    </div>
  );
}
