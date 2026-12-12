"use client";

import { useEffect } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim();

/* The internal panel and the sign-in screens (/login for clients, /nullify for admins)
   show lead and account details, so they are never recorded */
const UNRECORDED_PREFIXES = ["/authority", "/login", "/nullify"];
const isUnrecordedPath = (pathname: string | null) =>
  Boolean(pathname && UNRECORDED_PREFIXES.some((p) => pathname.startsWith(p)));

type ClarityWindow = Window & { clarity?: (...args: unknown[]) => void };

/**
 * Microsoft Clarity (heatmaps + session recordings).
 * Initialised once on the client; Clarity tracks App Router
 * (client-side) navigations automatically.
 * Not loaded on /authority, /login or /nullify, and stops recording if one of those is
 * reached after it loaded on a public page. The /user portal is recorded with
 * its text masked (data-clarity-mask on its layout).
 * Renders nothing, and is a no-op until NEXT_PUBLIC_CLARITY_PROJECT_ID is set.
 */
export default function MicrosoftClarity() {
  const pathname = usePathname();
  const unrecorded = isUnrecordedPath(pathname);

  useEffect(() => {
    if (unrecorded) (window as ClarityWindow).clarity?.("stop");
  }, [unrecorded]);

  if (!CLARITY_PROJECT_ID || unrecorded) return null;

  return (
    <Script
      id="microsoft-clarity"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");`,
      }}
    />
  );
}
