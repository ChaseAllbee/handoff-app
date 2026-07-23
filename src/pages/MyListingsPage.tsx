import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { activeCardSource } from "../data/cardSource";
import { cacheCards } from "../data/cardCache";
import { getCard } from "../data/helpers";
import { CardChip } from "../components/CardChip";
import type { Card } from "../types";

export function MyListingsPage() {
  const { currentUserId, listings, addListing, removeListing } = useApp();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Card[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const myHaves = listings.filter(
    (l) => l.userId === currentUserId && l.type === "have"
  );
  const myWants = listings.filter(
    (l) => l.userId === currentUserId && l.type === "want"
  );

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
      <h2>My Listings</h2>

      <div className="add-listing-form">
        <input
          className="search-input"
          placeholder="Search for a card to add..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {loading && <p className="empty-note">Searching...</p>}
      {error && <p className="empty-note">{error}</p>}

      {results.length > 0 && (
        <ul className="select-list">
          {results.map((card) => (
            <li key={card.id}>
              <CardChip card={card} />
              <button onClick={() => addListing(card.id, "have")}>Add to Have</button>
              <button onClick={() => addListing(card.id, "want")}>Add to Want</button>
            </li>
          ))}
        </ul>
      )}

      <div className="listing-columns">
        <div>
          <h3>Cards I Have</h3>
          {myHaves.length === 0 && <p className="empty-note">No cards listed yet.</p>}
          <ul className="select-list">
            {myHaves.map((listing) => {
              const card = getCard(listing.cardId);
              if (!card) return null;
              return (
                <li key={listing.id}>
                  <CardChip card={card} />
                  <button onClick={() => removeListing(listing.id)}>Remove</button>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h3>Cards I Want</h3>
          {myWants.length === 0 && <p className="empty-note">No cards listed yet.</p>}
          <ul className="select-list">
            {myWants.map((listing) => {
              const card = getCard(listing.cardId);
              if (!card) return null;
              return (
                <li key={listing.id}>
                  <CardChip card={card} />
                  <button onClick={() => removeListing(listing.id)}>Remove</button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
