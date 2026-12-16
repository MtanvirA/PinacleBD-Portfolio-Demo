import type { Metadata } from "next";
import { PageShellPlaceholder } from "@/components/layout/PageShellPlaceholder";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Reported Amazon FBA partner case studies and illustrative marketplace store reporting.",
};

export default function CaseStudiesPage() {
  return (
    <PageShellPlaceholder
      eyebrow="Case Studies"
      title="Partner stories and store reporting."
      summary="Documented Amazon FBA partner journeys and transparent reporting breakdowns."
    />
  );
}
