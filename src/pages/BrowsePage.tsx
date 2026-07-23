import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { activeCardSource } from "../data/cardSource";
import { cacheCards } from "../data/cardCache";
import { getUser } from "../data/helpers";
import { CardChip } from "../components/CardChip";
import { ProposeTradeModal } from "../components/ProposeTradeModal";
import type { Card } from "../types";

export function BrowsePage() {
  const { currentUserId, listings } = useApp();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Card[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [proposeTarget, setProposeTarget] = useState<{
    userId: string;
    cardId: string;
  } | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setError(null);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    const timeout = setTimeout(() => {
      activeCardSource
        .search(query)
        .then((cards) => {
          if (cancelled) return;
          cacheCards(cards);
          setResults(cards);
        })
        .catch(() => {
          if (!cancelled) setError("Couldn't reach the card database. Try again.");
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [query]);

  return (
    <div>
      <h2>Browse Cards</h2>
      <input
        className="search-input"
        placeholder="Search for a card..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p className="empty-note">Searching...</p>}
      {error && <p className="empty-note">{error}</p>}
      {!loading && !error && query.trim() && results.length === 0 && (
        <p className="empty-note">No cards found.</p>
      )}

      <ul className="browse-list">
        {results.map((card) => {
          const haves = listings.filter(
            (l) =>
              l.cardId === card.id &&
              l.type === "have" &&
              l.userId !== currentUserId
          );
          const wants = listings.filter(
            (l) =>
              l.cardId === card.id &&
              l.type === "want" &&
              l.userId !== currentUserId
          );

          return (
            <li key={card.id} className="browse-item">
              <CardChip card={card} />

              {haves.length > 0 && (
                <div className="browse-row">
                  <span className="browse-label">Have it:</span>
                  {haves.map((l) => {
                    const user = getUser(l.userId);
                    return (
                      <span key={l.id} className="trader-chip">
                        {user?.username}
                        <button
                          onClick={() =>
                            setProposeTarget({ userId: l.userId, cardId: card.id })
                          }
                        >
                          Propose Trade
                        </button>
                      </span>
                    );
                  })}
                </div>
              )}

              {wants.length > 0 && (
                <div className="browse-row">
                  <span className="browse-label">Want it:</span>
                  {wants.map((l) => {
                    const user = getUser(l.userId);
                    return (
                      <span key={l.id} className="trader-chip trader-chip-muted">
                        {user?.username}
                      </span>
                    );
                  })}
                </div>
              )}

              {haves.length === 0 && wants.length === 0 && (
                <p className="empty-note">No one has listed this card yet.</p>
              )}
            </li>
          );
        })}
      </ul>

      {proposeTarget && (
        <ProposeTradeModal
          targetUserId={proposeTarget.userId}
          initialRequestedCardId={proposeTarget.cardId}
          onClose={() => setProposeTarget(null)}
        />
      )}
    </div>
  );
}
