export type Page = "browse" | "listings" | "trades";

export function Nav({
  page,
  onChange,
  pendingCount,
}: {
  page: Page;
  onChange: (page: Page) => void;
  pendingCount: number;
}) {
  const items: { key: Page; label: string }[] = [
    { key: "browse", label: "Browse" },
    { key: "listings", label: "My Listings" },
    { key: "trades", label: `Trades${pendingCount > 0 ? ` (${pendingCount})` : ""}` },
  ];

  return (
    <nav className="nav">
      {items.map((item) => (
        <button
          key={item.key}
          className={item.key === page ? "nav-btn nav-btn-active" : "nav-btn"}
          onClick={() => onChange(item.key)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
