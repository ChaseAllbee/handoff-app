import type { Card } from "../types";

export function CardChip({ card }: { card: Card }) {
  return (
    <span className="card-chip">
      {card.imageUrl && (
        <img className="card-chip-img" src={card.imageUrl} alt={card.name} />
      )}
      {card.name}
      <span className="card-chip-meta">
        {card.set} · {card.rarity}
      </span>
    </span>
  );
}
