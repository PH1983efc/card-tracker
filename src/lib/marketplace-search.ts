import type { Card } from "@/types";

export type Marketplace = "vinted" | "ebay" | "cardmarket";

export function cardSearchQuery(card: Card): string {
  return [card.year, card.cardSet, card.playerName, card.cardNo, card.variant, card.cardDescription]
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

export function marketplaceSearchUrl(card: Card, marketplace: Marketplace): string {
  const query = cardSearchQuery(card);
  if (marketplace === "vinted") return `https://www.vinted.co.uk/catalog?search_text=${encodeURIComponent(query)}`;
  if (marketplace === "ebay") return `https://www.ebay.co.uk/sch/i.html?_nkw=${encodeURIComponent(query)}`;
  return `https://www.cardmarket.com/en/Other/Products/Search?searchString=${encodeURIComponent(query)}`;
}
