"use client";

import React, { useEffect, useRef, useState } from "react";

export interface DedicatedPartnerTOCSection {
  id: string;
  label: string;
}

export const DEDICATED_PARTNER_TOC_SECTIONS: DedicatedPartnerTOCSection[] = [
  { id: "boardroom-imperative", label: "1. Boardroom Capital Risk" },
  { id: "gnpa-crar-mechanics", label: "2. GNPA, NNPA & CRAR Math" },
  { id: "value-creation-architecture", label: "3. Value Creation Chain" },
  { id: "fragmented-vs-dedicated-matrix", label: "4. Partner vs Agencies Matrix" },
  { id: "c-suite-perspectives", label: "5. Board, CRO & CFO Matrix" },
  { id: "iracp-sensitivity-model", label: "6. IRACP Provisioning Model" },
  { id: "statutory-enforcement-engine", label: "7. Statutory & RBI Shield" },
  { id: "judicial-mandates", label: "8. Supreme Court Mandates" },
  { id: "board-diligence-checklist", label: "9. 8-Point Board Audit" },
  { id: "institutional-onboarding", label: "10. Pilot & Bulk CSV Desk" },
  { id: "boardroom-faqs", label: "11. Executive FAQs" },
  { id: "primary-authorities", label: "12. Statutes & RBI Portals" },
];

export default function DedicatedPartnerTableOfContents() {
  const [activeId, setActiveId] = useState<string>(
    DEDICATED_PARTNER_TOC_SECTIONS[0].id
  );
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      for (let i = DEDICATED_PARTNER_TOC_SECTIONS.length - 1; i >= 0; i--) {
        const section = DEDICATED_PARTNER_TOC_SECTIONS[i];
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= top) {
            setActiveId(section.id);
            return;
          }
        }
      }
      setActiveId(DEDICATED_PARTNER_TOC_SECTIONS[0].id);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    // Close the dropdown first and measure on the next frame: it sits above the
    // sections, so collapsing it after measuring made the jump overshoot.
    setIsOpen(false);
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top: y, behavior: "smooth" });
        window.history.pushState(null, "", `#${id}`);
        setActiveId(id);
      }
    });

  };

  const activeSection =
    DEDICATED_PARTNER_TOC_SECTIONS.find((s) => s.id === activeId) ||
    DEDICATED_PARTNER_TOC_SECTIONS[0];

  return (
    <>
      {/* Mobile Sticky TOC Bar */}
      <div
        ref={dropdownRef}
        className="lg:hidden sticky top-20 z-30 bg-slate-50/95 backdrop-blur-sm border-b border-slate-200 py-3 px-4 -mx-4 sm:-mx-6 mb-4 select-none"
      >
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="dedicated-partner-mobile-toc"
          className="w-full flex items-center justify-between px-4 py-2.5 bg-white border border-slate-300 rounded-xl shadow-xs text-xs font-bold text-slate-800"
        >
          <span className="flex items-center gap-2 truncate">
            <span className="w-2 h-2 rounded-full bg-[#DC2626] shrink-0" />
            <span className="text-slate-500 uppercase tracking-wider text-[10px]">
              Briefing Section:
            </span>
            <span className="text-slate-900 truncate">
              {activeSection.label}
            </span>
          </span>
          <span className="text-slate-500 text-xs ml-2 shrink-0">
            {isOpen ? "Close ▲" : "Index ▼"}
          </span>
        </button>

        {isOpen && (
          <div
            id="dedicated-partner-mobile-toc"
            className="mt-2 bg-white border border-slate-200 rounded-xl shadow-xl p-2 max-h-72 overflow-y-auto space-y-1"
          >
            {DEDICATED_PARTNER_TOC_SECTIONS.map((s) => {
              const isActive = s.id === activeId;
              return (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={(e) => scrollToSection(e, s.id)}
                  className={`block px-3 py-2 rounded-lg text-xs transition-colors ${
                    isActive
                      ? "bg-[#DC2626] text-white font-bold shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium"
                  }`}
                >
                  {s.label}
                </a>
              );
            })}
          </div>
        )}
      </div>

      {/* Desktop Sticky Sidebar TOC (Strict Zero-Heading Compliance) */}
      <aside
        aria-label="Board Briefing Table of Contents"
        className="hidden lg:block w-64 xl:w-72 shrink-0 sticky top-28 self-start"
      >
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="pb-3 mb-3 border-b border-slate-100">
            <span className="block text-[10px] font-extrabold uppercase tracking-widest text-[#DC2626]">
              Board &amp; CRO Briefing
            </span>
            <p className="text-sm font-black text-slate-900 mt-0.5">
              Executive Navigation
            </p>
          </div>

          <nav className="space-y-1">
            {DEDICATED_PARTNER_TOC_SECTIONS.map((s) => {
              const isActive = s.id === activeId;
              return (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={(e) => scrollToSection(e, s.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all ${
                    isActive
                      ? "bg-[#DC2626] text-white font-bold shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      isActive ? "bg-white" : "bg-slate-300"
                    }`}
                  />
                  <span className="truncate">{s.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-5 pt-4 border-t border-slate-100 space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              RBI Fair Practices Aligned
            </span>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Built for Bank Boards, MDs, CROs &amp; Stressed Assets Committees
              evaluating legal recovery partnerships.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
