"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Card } from "@/types";
import { cardSearchQuery, marketplaceSearchUrl } from "@/lib/marketplace-search";

export default function MissingCardsPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    let active = true;
    fetch("/api/cards?needsOnly=true", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.error || "Could not load missing cards.");
        if (active) setCards(data.cards ?? []);
      })
      .catch((reason) => { if (active) setError(reason instanceof Error ? reason.message : "Could not load missing cards."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => filter === "all" ? cards : cards.filter(card => card.sheet === filter), [cards, filter]);

  return (
    <main className="min-h-screen bg-[#020b1c] px-4 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-semibold text-sky-300 hover:text-sky-200">← Back to tracker</Link>
        <header className="mt-6 mb-8">
          <p className="text-xs font-black uppercase tracking-[.3em] text-sky-300">Marketplace finder</p>
          <h1 className="mt-2 text-3xl font-black uppercase italic sm:text-5xl">Missing cards</h1>
          <p className="mt-3 max-w-2xl text-sm text-blue-100/70">Search your outstanding cards on Vinted, eBay and Cardmarket. These links open marketplace searches; listings and prices are checked on the marketplace itself.</p>
        </header>
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="rounded-xl border border-amber-400/20 bg-amber-400/10 px-4 py-3 text-sm font-bold text-amber-200">{loading ? "Loading…" : filtered.length + " cards to find"}</span>
          <select value={filter} onChange={event => setFilter(event.target.value)} className="rounded-xl border border-sky-300/20 bg-[#071a37] px-4 py-3 text-sm text-white">
            <option value="all">All collections</option>
            <option value="master">Everton</option>
            <option value="donruss">Donruss</option>
            <option value="topps-now">Topps Now</option>
            <option value="extra-collections">Extras</option>
          </select>
        </div>
        {error && <p role="alert" className="rounded-xl border border-red-400/30 bg-red-950/40 p-4 text-sm text-red-200">{error}</p>}
        {loading ? <p className="py-12 text-center text-blue-100/60">Loading your missing cards…</p> : filtered.length === 0 ? (
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/5 p-8 text-center">
            <h2 className="text-xl font-bold text-emerald-200">No missing cards in this collection</h2>
            <p className="mt-2 text-sm text-blue-100/60">Everything marked as collecting is currently ticked off.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(card => (
              <article key={card.databaseId} className="flex flex-col gap-3 rounded-2xl border border-sky-300/15 bg-[#071a37]/70 p-4 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1">
                  <p className="font-bold">{card.playerName} <span className="text-blue-100/60">#{card.cardNo}</span></p>
                  <p className="mt-1 text-xs text-blue-100/60">{[card.year, card.cardSet, card.variant, card.cardDescription].filter(Boolean).join(" · ")}</p>
                  <p className="mt-1 truncate text-[11px] text-blue-100/35">{cardSearchQuery(card)}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <a href={marketplaceSearchUrl(card, "vinted")} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-sky-500/20 px-3 py-2 text-xs font-bold text-sky-200 hover:bg-sky-500/30">Vinted</a>
                  <a href={marketplaceSearchUrl(card, "ebay-uk")} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/15">eBay UK</a>
                  <a href={marketplaceSearchUrl(card, "ebay-us")} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/15">eBay.com</a>
                  <a href={marketplaceSearchUrl(card, "cardhobby")} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/15">CardHobby</a>
                  <a href={marketplaceSearchUrl(card, "comc")} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/15">COMC</a>
                  <a href={marketplaceSearchUrl(card, "cardmarket")} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/15">eBay.com</a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
