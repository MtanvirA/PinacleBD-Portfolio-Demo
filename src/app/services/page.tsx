import type { Metadata } from "next";
import { PageShellPlaceholder } from "@/components/layout/PageShellPlaceholder";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-service store management across Amazon FBA, Walmart, eBay, and TikTok Shop.",
};

export default function ServicesPage() {
  return (
    <PageShellPlaceholder
      eyebrow="Marketplace Services"
      title="Four marketplaces, eight daily operational jobs."
      summary="Store setup, product research, pricing and inventory, fulfillment, buyer support, marketing, reporting, and growth."
    />
  );
}
