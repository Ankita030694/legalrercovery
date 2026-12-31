"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { PaymentModal } from "./PaymentModal";
import { markSignupEntry } from "@/lib/signupEntry";

/**
 * Site-wide sign-up prompts on public pages:
 *  1. A slim bar fixed to the bottom of the screen that appears once the visitor scrolls,
 *     so the sign-up form is one tap away on long articles (the in-page buttons can be
 *     10,000+ px apart on a phone).
 *  2. The full form as a popup, but only for engaged readers (most of the page read and
 *     some time spent), at most once per session and not again for a week after it is closed.
 *     It used to open 3 seconds after landing, which covers the page before a search visitor
 *     has read anything; Google treats that as an intrusive interstitial on mobile.
 *
 * Pages with a form of their own (data-inline-recovery-form) keep both out of its way: the bar
 * hides while that form is on screen, and the popup never opens once someone starts filling it in.
 */

const INLINE_FORM_SELECTOR = "[data-inline-recovery-form]";
const POPUP_MIN_SECONDS = 30;
const POPUP_MIN_SCROLL_FRACTION = 0.6;
const POPUP_SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;
const POPUP_DISMISSED_KEY = "lrPopupDismissedAt";
const BAR_SHOW_AFTER_PX = 500;

function isExcludedPath(pathname: string): boolean {
  return (
    pathname.startsWith("/authority") ||
    pathname.startsWith("/user") ||
    pathname.startsWith("/nullify") ||
    pathname.startsWith("/contact") ||
    pathname.includes("thank-you") ||
    pathname.startsWith("/payment-success") ||
    pathname.startsWith("/payment-cancelled") ||
    pathname.startsWith("/payment-failure") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/resume") ||
    pathname.startsWith("/email-landing") ||
    // Has its own sticky "Start for ₹999" button
    pathname.startsWith("/recover-my-money")
  );
}

function readStorage(storage: "local" | "session", key: string): string | null {
  try {
    return (storage === "local" ? localStorage : sessionStorage).getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(storage: "local" | "session", key: string, value: string) {
  try {
    (storage === "local" ? localStorage : sessionStorage).setItem(key, value);
  } catch {}
}

function isInlineFormOnScreen(): boolean {
  const rect = document.querySelector(INLINE_FORM_SELECTOR)?.getBoundingClientRect();
  return !!rect && rect.bottom > 0 && rect.top < window.innerHeight;
}

export default function TimedPopupModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const pathname = usePathname();
  const excluded = !pathname || isExcludedPath(pathname);
  // The home page has its own hero form button: show the bar there, but never the popup.
  const popupAllowed = !excluded && pathname !== "/" && process.env.NODE_ENV !== "development";

  // Sticky bar: visible after the first screenful of scrolling.
  useEffect(() => {
    setShowBar(false);
    if (excluded) return;
    const onScroll = () => setShowBar(window.scrollY > BAR_SHOW_AFTER_PX && !isInlineFormOnScreen());
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname, excluded]);

  // Let other fixed elements (the WhatsApp button) sit above the bar.
  useEffect(() => {
    const root = document.documentElement;
    if (showBar && !isOpen) root.style.setProperty("--sticky-cta-offset", "76px");
    else root.style.removeProperty("--sticky-cta-offset");
    return () => {
      root.style.removeProperty("--sticky-cta-offset");
    };
  }, [showBar, isOpen]);

  // Engagement-based popup.
  useEffect(() => {
    setIsOpen(false);
    if (!popupAllowed) return;

    if (readStorage("session", "hasOpenedPaymentModal") === "true") return;
    const dismissedAt = Number(readStorage("local", POPUP_DISMISSED_KEY) || 0);
    if (dismissedAt && Date.now() - dismissedAt < POPUP_SNOOZE_MS) return;

    const startedAt = Date.now();
    let done = false;

    const maybeOpen = () => {
      if (done) return;
      if ((window as any).__isPaymentModalOpen) return;
      if (readStorage("session", "hasOpenedPaymentModal") === "true") {
        done = true;
        return;
      }
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const readFraction = scrollable > 0 ? window.scrollY / scrollable : 1;
      const seconds = (Date.now() - startedAt) / 1000;
      if (seconds >= POPUP_MIN_SECONDS && readFraction >= POPUP_MIN_SCROLL_FRACTION) {
        done = true;
        markSignupEntry("auto_popup");
        setIsOpen(true);
      }
    };

    const handleModalStateChange = (e: any) => {
      // Another form (a page button, the bar) was opened: don't stack the popup on top of it.
      if (e?.detail?.isOpen) done = true;
    };

    const handleFocusIn = (e: FocusEvent) => {
      // Someone is filling in the form on the page: don't cover it with a second one.
      if ((e.target as Element | null)?.closest?.(INLINE_FORM_SELECTOR)) done = true;
    };

    const interval = setInterval(maybeOpen, 2000);
    window.addEventListener("scroll", maybeOpen, { passive: true });
    window.addEventListener("paymentModalStateChange", handleModalStateChange);
    document.addEventListener("focusin", handleFocusIn);
    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", maybeOpen);
      window.removeEventListener("paymentModalStateChange", handleModalStateChange);
      document.removeEventListener("focusin", handleFocusIn);
    };
  }, [pathname, popupAllowed]);

  if (excluded) return null;

  return (
    <>
      {showBar && !isOpen && (
        <div
          className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-sm shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
          style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
          <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2.5">
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[13px] font-black text-[#111827] sm:text-sm">Money stuck? Send a legal notice</p>
              <p className="truncate text-[11px] font-semibold text-slate-500 sm:text-xs">From ₹999 · no court visits</p>
            </div>
            <button
              type="button"
              data-cta="sticky_bar"
              onClick={() => {
                markSignupEntry("sticky_bar");
                setIsOpen(true);
              }}
              className="shrink-0 rounded-xl bg-[#DC2626] px-4 py-3 text-sm font-black text-white shadow-md shadow-red-900/20 transition-colors hover:bg-[#B91C1C] active:bg-[#991B1B] touch-manipulation"
            >
              Start now
            </button>
          </div>
        </div>
      )}
      <PaymentModal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          writeStorage("session", "hasOpenedPaymentModal", "true");
          writeStorage("local", POPUP_DISMISSED_KEY, String(Date.now()));
        }}
      />
    </>
  );
}
