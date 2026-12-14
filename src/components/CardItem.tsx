"use client";

import { Check, Loader2, ImageIcon, Search } from "lucide-react";
import { marketplaceSearchUrl } from "@/lib/marketplace-search";
import type { Card, ViewMode } from "../types";
import { useState } from "react";

interface CardItemProps {
  card: Card;
  viewMode: ViewMode;
  updating: boolean;
  onToggleGot: (card: Card, got: boolean) => void;
}

function getVariantColor(variant: string): string {
  const v = variant.toLowerCase();
  if (v.includes("gold")) return "from-yellow-500/20 to-amber-600/20 border-yellow-500/30";
  if (v.includes("netbuster")) return "from-red-500/20 to-orange-600/20 border-red-500/30";
  if (v.includes("voltage")) return "from-yellow-400/20 to-lime-500/20 border-yellow-400/30";
  if (v.includes("premier league parallel")) return "from-purple-500/20 to-pink-600/20 border-purple-500/30";
  if (v.includes("foil") || v.includes("refractor")) return "from-cyan-500/20 to-blue-600/20 border-cyan-500/30";
  if (v.includes("rainbow")) return "from-pink-500/20 to-purple-600/20 border-pink-500/30";
  if (v.includes("base")) return "from-gray-500/10 to-gray-600/10 border-gray-500/20";
  return "from-sky-500/10 to-blue-600/10 border-indigo-500/20";
}

function getVariantBadgeColor(variant: string): string {
  const v = variant.toLowerCase();
  if (v.includes("gold")) return "bg-yellow-500/20 text-yellow-300";
  if (v.includes("netbuster")) return "bg-red-500/20 text-red-300";
  if (v.includes("voltage")) return "bg-yellow-400/20 text-yellow-200";
  if (v.includes("premier league parallel")) return "bg-purple-500/20 text-purple-300";
  if (v.includes("foil") || v.includes("refractor")) return "bg-cyan-500/20 text-cyan-300";
  if (v.includes("rainbow")) return "bg-pink-500/20 text-pink-300";
  if (v.includes("base")) return "bg-gray-500/20 text-blue-100/85";
  return "bg-sky-400/15 text-sky-200";
}

function OnOrderBadge({ quantity }: { quantity: number }) {
  if (quantity <= 0) return null;
  return (
    <span className="text-[10px] font-bold px-2 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-400/30">
      ON ORDER{quantity > 1 ? ` ×${quantity}` : ""}
    </span>
  );
}

export default function CardItem({ card, viewMode, updating, onToggleGot }: CardItemProps) {
  const [imgError, setImgError] = useState(false);

  if (viewMode === "list") {
    return (
      <div className={`flex items-center gap-4 p-3 rounded-xl border transition-all hover:bg-white/[0.02] ${card.got ? "border-emerald-500/20 bg-emerald-500/5" : "border-sky-300/15 bg-[#071a37]/30"}`}>
        <div className="w-12 h-12 rounded-lg bg-[#102d56] flex items-center justify-center text-sm font-bold text-blue-100/85 shrink-0">#{card.cardNo}</div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white truncate">{card.playerName}</p>
          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${getVariantBadgeColor(card.variant)}`}>{card.variant}</span>
            {card.cardDescription && <span className="text-xs text-blue-100/55 truncate">{card.cardDescription}</span>}
            <OnOrderBadge quantity={card.onOrderQuantity ?? 0} />
          </div>
        </div>
        {card.collecting && <span className="hidden sm:inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full bg-sky-400/15 text-sky-200">Collecting</span>}
        {card.collecting && !card.got && <a href={marketplaceSearchUrl(card, "vinted")} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-lg bg-sky-500/15 px-3 py-2 text-xs font-bold text-sky-200 hover:bg-sky-500/25">Find</a>}
        <button
          onClick={() => onToggleGot(card, !card.got)}
          disabled={updating}
          className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${card.got ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" : "bg-[#102d56] text-blue-100/55 hover:bg-[#1b477e] hover:text-blue-100/85"} ${updating ? "opacity-50" : ""}`}
        >
          {updating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
        </button>
      </div>
    );
  }

  return (
    <div className={`group relative rounded-2xl border overflow-hidden transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-black/20 bg-gradient-to-br ${getVariantColor(card.variant)} ${card.got ? "ring-2 ring-emerald-500/50" : ""}`}>
      <div className="aspect-[3/4] relative overflow-hidden bg-[#0b2347]/80">
        {card.imageUrl && !imgError ? (
          <img src={card.imageUrl} alt={card.playerName} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" onError={() => setImgError(true)} />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-600">
            <ImageIcon className="h-8 w-8 mb-2 opacity-30" />
            <span className="text-3xl font-black opacity-20">#{card.cardNo}</span>
          </div>
        )}
        {card.got && (
          <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center shadow-2xl shadow-emerald-500/50">
              <Check className="h-8 w-8 text-white" strokeWidth={3} />
            </div>
          </div>
        )}
        <div className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-1 rounded-lg backdrop-blur-md ${getVariantBadgeColor(card.variant)}`}>{card.variant}</div>
        {card.collecting && <div className="absolute top-2 right-2 text-[10px] font-bold px-2 py-1 rounded-lg bg-indigo-500/80 text-white backdrop-blur-md">Collecting</div>}
        {card.onOrderQuantity > 0 && (
          <div className="absolute bottom-2 left-2">
            <OnOrderBadge quantity={card.onOrderQuantity} />
          </div>
        )}
      </div>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-white truncate">{card.playerName}</p>
            <p className="text-xs text-blue-100/70 mt-0.5">#{card.cardNo}{card.cardDescription ? ` · ${card.cardDescription}` : ""}</p>
          </div>
          <button
            onClick={() => onToggleGot(card, !card.got)}
            disabled={updating}
            className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all ${card.got ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30" : "bg-[#102d56] text-blue-100/55 hover:bg-[#1b477e] hover:text-white"} ${updating ? "opacity-50" : ""}`}
          >
            {updating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
          </button>
        </div>
        {card.collecting && !card.got && <div className="mt-3 flex gap-2">
          <a href={marketplaceSearchUrl(card, "vinted")} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-sky-500/15 px-2 py-2 text-[11px] font-bold text-sky-200 hover:bg-sky-500/25"><Search size={12}/> Vinted</a>
          <a href={marketplaceSearchUrl(card, "ebay-uk")} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center rounded-lg bg-white/5 px-2 py-2 text-[11px] font-bold text-blue-100/80 hover:bg-white/10">eBay UK</a>
          <a href={marketplaceSearchUrl(card, "ebay-us")} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center rounded-lg bg-white/5 px-2 py-2 text-[11px] font-bold text-blue-100/80 hover:bg-white/10">eBay.com</a>
          <a href={marketplaceSearchUrl(card, "cardhobby")} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center rounded-lg bg-white/5 px-2 py-2 text-[11px] font-bold text-blue-100/80 hover:bg-white/10">CardHobby</a>
          <a href={marketplaceSearchUrl(card, "comc")} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center rounded-lg bg-white/5 px-2 py-2 text-[11px] font-bold text-blue-100/80 hover:bg-white/10">COMC</a>
        </div>}
      </div>
    </div>
  );
}
