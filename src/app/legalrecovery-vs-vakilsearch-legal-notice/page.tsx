import type { Metadata } from "next";
import ComparisonPage from "@/components/comparison/ComparisonPage";
import { comparisonMetadata } from "@/lib/comparison-pages";

const SLUG = "legalrecovery-vs-vakilsearch-legal-notice";

export const metadata: Metadata = comparisonMetadata(SLUG);

export default function Page() {
  return <ComparisonPage slug={SLUG} />;
}
