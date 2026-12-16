import type { Metadata } from "next";
import { PageShellPlaceholder } from "@/components/layout/PageShellPlaceholder";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Operational notes from Pinnacle BD on sourcing, marketplace selection, reporting, and account health.",
};

export default function BlogPage() {
  return (
    <PageShellPlaceholder
      eyebrow="Insights"
      title="How the work actually gets done."
      summary="Notes from operating marketplace stores: product screening, reporting structure, platform selection, and account health."
    />
  );
}
