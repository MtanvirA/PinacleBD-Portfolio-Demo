import { MARKETPLACES } from "@/content/home";
import { MarketplaceRail } from "./MarketplaceRail";

export function MarketplaceSection() {
  return <MarketplaceRail items={MARKETPLACES} />;
}
