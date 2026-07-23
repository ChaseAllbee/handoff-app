import { useApp } from "../context/AppContext";
import { getCard, getUser } from "../data/helpers";
import { CardChip } from "../components/CardChip";
import type { TradeProposal } from "../types";

function ProposalCards({ cardIds }: { cardIds: string[] }) {
  return (
    <>
      {cardIds.map((id) => {
        const card = getCard(id);
        return card ? <CardChip key={id} card={card} /> : null;
      })}
    </>
  );
}

export function TradesPage() {
  const { currentUserId, proposals, respondToProposal } = useApp();

  const incoming = proposals.filter(
    (p) => p.toUserId === currentUserId && p.status === "pending"
  );
  const outgoing = proposals.filter((p) => p.fromUserId === currentUserId);
  const history = proposals.filter(
    (p) => p.toUserId === currentUserId && p.status !== "pending"
  );

  function renderProposal(p: TradeProposal, showActions: boolean) {
    const fromUser = getUser(p.fromUserId);
    const toUser = getUser(p.toUserId);
    return (
      <li key={p.id} className="proposal-item">
        <div>
          <strong>{fromUser?.username}</strong> offers{" "}
          <ProposalCards cardIds={p.offeredCardIds} /> to <strong>{toUser?.username}</strong>{" "}
          for <ProposalCards cardIds={p.requestedCardIds} />
        </div>
        <div className="proposal-status">Status: {p.status}</div>
        {showActions && (
          <div className="modal-actions">
            <button onClick={() => respondToProposal(p.id, "accepted")}>Accept</button>
            <button onClick={() => respondToProposal(p.id, "declined")}>Decline</button>
          </div>
        )}
      </li>
    );
  }

  return (
    <div>
      <h2>Trades</h2>

      <h3>Incoming Proposals</h3>
      {incoming.length === 0 && <p className="empty-note">No pending proposals.</p>}
      <ul className="select-list">{incoming.map((p) => renderProposal(p, true))}</ul>

      <h3>My Sent Proposals</h3>
      {outgoing.length === 0 && <p className="empty-note">You haven't proposed any trades.</p>}
      <ul className="select-list">{outgoing.map((p) => renderProposal(p, false))}</ul>

      {history.length > 0 && (
        <>
          <h3>History</h3>
          <ul className="select-list">{history.map((p) => renderProposal(p, false))}</ul>
        </>
      )}
    </div>
  );
}
