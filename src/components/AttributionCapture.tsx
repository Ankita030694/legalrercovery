"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";
import { listenForSignupClicks } from "@/lib/signupEntry";

/** Records where the visitor came from when they land on any page. Renders nothing. */
export default function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
    listenForSignupClicks();
  }, []);

  return null;
}
