import { MARKETPLACES } from "@/content/home";
import { MarketplaceDeck } from "./MarketplaceDeck";

export function MarketplaceSection() {
  return <MarketplaceDeck items={MARKETPLACES} />;
}
