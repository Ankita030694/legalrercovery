import PlayStoreBadge from "@/components/PlayStoreBadge";
import type { AppLinkPlace } from "@/lib/app-links";

const COPY = {
  en: {
    title: "Get the Legal Recovery Android app",
    text: "Start a recovery case and track every legal notice from your phone. Free to download on Google Play.",
  },
  hi: {
    title: "Legal Recovery का Android ऐप डाउनलोड करें",
    text: "अपने फ़ोन से रिकवरी केस शुरू करें और हर लीगल नोटिस को ट्रैक करें। Google Play पर डाउनलोड मुफ़्त है।",
  },
};

/**
 * Card that points to the Android app. The title is a paragraph, not a heading, because the card
 * repeats on hundreds of pages and would add the same line to every page's heading outline.
 */
export default function AppDownloadBanner({
  place,
  lang = "en",
  className = "",
}: {
  place: AppLinkPlace;
  lang?: keyof typeof COPY;
  className?: string;
}) {
  const { title, text } = COPY[lang];
  return (
    <aside
      aria-label={title}
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-2xl border border-slate-200/90 bg-white p-5 sm:px-7 sm:py-6 text-left shadow-sm ${className}`}
    >
      <div className="flex items-start sm:items-center gap-4">
        <img
          src="/favicon/apple-touch-icon.png"
          alt="Legal Recovery app icon"
          title="Legal Recovery app"
          width={180}
          height={180}
          loading="lazy"
          className="h-12 w-12 shrink-0 rounded-xl border border-slate-200/90"
        />
        <div>
          <p className="text-base md:text-lg font-black leading-snug tracking-tight text-slate-900">{title}</p>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-slate-600">{text}</p>
        </div>
      </div>
      <PlayStoreBadge place={place} className="self-start sm:self-center" />
    </aside>
  );
}
