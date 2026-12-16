import type { Metadata } from "next";
import { PageShellPlaceholder } from "@/components/layout/PageShellPlaceholder";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How Pinnacle BD builds, launches, and scales managed e-commerce marketplace stores.",
};

export default function ProcessPage() {
  return (
    <PageShellPlaceholder
      eyebrow="Our Process"
      title="How a marketplace store gets built."
      summary="Discovery and strategy, store setup, research and daily operations, and ongoing optimization."
    />
  );
}
