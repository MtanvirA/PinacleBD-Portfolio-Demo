import type { Metadata } from "next";
import { PageShellPlaceholder } from "@/components/layout/PageShellPlaceholder";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free 30-minute consultation with Pinnacle BD or reach our US and Bangladesh offices.",
};

export default function ContactPage() {
  return (
    <PageShellPlaceholder
      eyebrow="Contact"
      title="Start with a free thirty-minute consultation."
      summary="Direct consultation intake and verified US and Bangladesh office contact channels."
    />
  );
}
