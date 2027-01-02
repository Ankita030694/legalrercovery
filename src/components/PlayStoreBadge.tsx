"use client";

import { playStoreUrl, type AppLinkPlace } from "@/lib/app-links";
import { trackClarityEvent } from "@/lib/clarity";

/** "Get it on Google Play" badge linking to the Legal Recovery Android app. */
export default function PlayStoreBadge({
  place,
  className = "",
}: {
  place: AppLinkPlace;
  className?: string;
}) {
  return (
    <a
      href={playStoreUrl(place)}
      target="_blank"
      rel="noopener noreferrer nofollow"
      data-cta={`play_store_${place}`}
      onClick={() => trackClarityEvent("play_store_click")}
      className={`inline-block shrink-0 rounded-[13px] transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#DC2626]/40 ${className}`}
    >
      <img
        src="/google-play-badge.svg"
        alt="Get the Legal Recovery app on Google Play"
        title="Get the Legal Recovery app on Google Play"
        width={217}
        height={60}
        loading="lazy"
        className="h-12 w-auto"
      />
    </a>
  );
}
