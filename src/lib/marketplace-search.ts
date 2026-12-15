import type { Card } from "@/types";

export type Marketplace = "vinted" | "ebay-uk" | "ebay-us" | "cardhobby" | "comc";

export function cardSearchQuery(card: Card): string {
  return [card.year, card.cardSet, card.playerName, card.cardNo, card.variant, card.cardDescription]
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

export function marketplaceSearchUrl(card: Card, marketplace: Marketplace): string {
  const query = cardSearchQuery(card);
  const encoded = encodeURIComponent(query);
  if (marketplace === "vinted") return `https://www.vinted.co.uk/catalog?search_text=${encoded}`;
  if (marketplace === "ebay-uk") return `https://www.ebay.co.uk/sch/i.html?_nkw=${encoded}`;
  if (marketplace === "ebay-us") return `https://www.ebay.com/sch/i.html?_nkw=${encoded}`;
  if (marketplace === "cardhobby") {
    return `https://www.google.com/search?q=${encodeURIComponent("site:cardhobby.com " + query)}`;
  }
  return `https://www.comc.com/Cards/Soccer,=${encoded}`;
}
