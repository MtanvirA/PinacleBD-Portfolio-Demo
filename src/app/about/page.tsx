import type { Metadata } from "next";
import { PageShellPlaceholder } from "@/components/layout/PageShellPlaceholder";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Pinnacle BD, our mission, leadership, and marketplace operations team.",
};

export default function AboutPage() {
  return (
    <PageShellPlaceholder
      eyebrow="About Pinnacle BD"
      title="The team and standards behind every store."
      summary="Company overview, mission and vision, core values, leadership, and operations specialists."
    />
  );
}
