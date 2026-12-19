import ComparisonPageClient from "./ComparisonPageClient";
import { comparisonJsonLd, getComparisonPage } from "@/lib/comparison-pages";

/** Server wrapper: emits the structured data, then renders the interactive page. */
export default function ComparisonPage({ slug }: { slug: string }) {
  const page = getComparisonPage(slug);
  return (
    <>
      {comparisonJsonLd(page).map((schema) => (
        <script
          key={schema["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ComparisonPageClient page={page} />
    </>
  );
}
