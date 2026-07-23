import { useState } from "react";
import "./App.css";
import { AppProvider, useApp } from "./context/AppContext";
import { Nav } from "./components/Nav";
import type { Page } from "./components/Nav";
import { BrowsePage } from "./pages/BrowsePage";
import { MyListingsPage } from "./pages/MyListingsPage";
import { TradesPage } from "./pages/TradesPage";

function AppShell() {
  const [page, setPage] = useState<Page>("browse");
  const { currentUserId, proposals } = useApp();
  const pendingCount = proposals.filter(
    (p) => p.toUserId === currentUserId && p.status === "pending"
  ).length;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Card Trade</h1>
        <Nav page={page} onChange={setPage} pendingCount={pendingCount} />
      </header>
      <main className="app-main">
        {page === "browse" && <BrowsePage />}
        {page === "listings" && <MyListingsPage />}
        {page === "trades" && <TradesPage />}
      </main>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
