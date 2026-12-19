import type { Metadata } from "next";
import ComparisonPage from "@/components/comparison/ComparisonPage";
import { comparisonMetadata } from "@/lib/comparison-pages";

const SLUG = "legal-notice-vs-consumer-court-complaint";

export const metadata: Metadata = comparisonMetadata(SLUG);

export default function Page() {
  return <ComparisonPage slug={SLUG} />;
}
