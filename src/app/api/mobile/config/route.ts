import { NextResponse } from "next/server";
import { getDbAndBucket } from "@/lib/mongodb";
import {
  DEFAULT_FUNNEL_SETTINGS,
  getFunnelSettings,
} from "@/lib/funnel-config";
import { PHYSICAL_DISPATCH_FEE_PER_PARTY } from "@/lib/physical-dispatch";
import { CONCILIATION_FEE_PER_PARTY } from "@/lib/conciliation-pricing";
import { RECOVERY_TYPES } from "@/lib/recoveryTypes";
import { WHATSAPP_CHAT_URL } from "@/lib/whatsapp-chat";

export const dynamic = "force-dynamic";

/**
 * GET /api/mobile/config (Public — Mobile App v1 Endpoint #1)
 *
 * Supplies minimum supported mobile app version, authoritative server pricing,
 * recovery type list, support channels, and external URLs.
 */
export async function GET() {
  let pricePerParty = DEFAULT_FUNNEL_SETTINGS.basePricePerOpposition;

  try {
    const { db } = await getDbAndBucket("fs");
    const settings = await getFunnelSettings(db);
    if (
      typeof settings.basePricePerOpposition === "number" &&
      settings.basePricePerOpposition > 0
    ) {
      pricePerParty = Math.round(settings.basePricePerOpposition);
    }
  } catch {
    // Fall back to default server pricing if DB is momentarily unavailable.
  }

  return NextResponse.json(
    {
      minSupportedVersion: (
        process.env.MOBILE_MIN_SUPPORTED_VERSION || "1.0.0"
      ).trim(),
      pricePerParty,
      speedPostFeePerParty: PHYSICAL_DISPATCH_FEE_PER_PARTY,
      conciliationFeePerParty: CONCILIATION_FEE_PER_PARTY,
      maxPartiesPerPurchase: 5,
      recoveryTypes: RECOVERY_TYPES.map((t) => ({
        value: t.value,
        label: t.label,
      })),
      support: {
        email: (
          process.env.MOBILE_SUPPORT_EMAIL || "notify@legalrecovery.in"
        ).trim(),
        phone: (process.env.MOBILE_SUPPORT_PHONE || "+91 98186 83380").trim(),
        whatsappUrl: (
          process.env.MOBILE_SUPPORT_WHATSAPP_URL || WHATSAPP_CHAT_URL
        ).trim(),
      },
      urls: {
        privacyPolicy: "https://www.legalrecovery.in/privacy-policy",
        terms: "https://www.legalrecovery.in/terms-and-conditions",
        website: "https://www.legalrecovery.in",
        introVideo: (
          process.env.MOBILE_INTRO_VIDEO_URL ||
          "https://www.legalrecovery.in/send-legal-notice"
        ).trim(),
        playStore: (
          process.env.MOBILE_PLAY_STORE_URL ||
          "https://play.google.com/store/apps/details?id=in.legalrecovery.app"
        ).trim(),
        appStore: (process.env.MOBILE_APP_STORE_URL || "").trim(),
      },
    },
    { status: 200 }
  );
}
