"use client";

import React, { useEffect, useState, useRef } from "react";

export interface TOCSection {
  id: string;
  label: string;
}

export const AGRI_COLD_STORAGE_TOC_SECTIONS: TOCSection[] = [
  { id: "heading-pack-overview", label: "TEMPLATE PACK OVERVIEW" },
  { id: "heading-notice-workspace", label: "INTERACTIVE WORKSPACE" },
  { id: "heading-cold-storage-anatomy", label: "PRE-AUCTION ANATOMY" },
  { id: "heading-agro-dealer-anatomy", label: "AGRO-DEALER ANATOMY" },
  { id: "heading-deficit-clause", label: "POST-AUCTION DEFICIT" },
  { id: "heading-ready-schedules", label: "LOT & LEDGER SCHEDULES" },
  { id: "heading-dispatch-sequence", label: "RPAD & DAILY SERVICE" },
  { id: "heading-annexure-packet", label: "ANNEXURES & BSA s.63" },
  { id: "heading-dual-cta", label: "ADVOCATE DISPATCH" },
  { id: "heading-related-network", label: "RELATED GUIDES & TOOLS" },
  { id: "heading-faqs", label: "FREQUENTLY ASKED QUESTIONS" },
  { id: "heading-sources", label: "STATUTORY SOURCES" },
];

interface AgriColdStorageTOCProps {
  sections?: TOCSection[];
}

export default function AgriColdStorageTOC({
  sections = AGRI_COLD_STORAGE_TOC_SECTIONS,
}: AgriColdStorageTOCProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id || "");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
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
      const scrollPosition = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= top) {
            setActiveId(sections[i].id);
            return;
          }
        }
      }

      if (sections[0]) {
        setActiveId(sections[0].id);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    // Close the dropdown first and measure on the next frame: it sits above the
    // sections, so collapsing it after measuring made the jump overshoot.
    setIsOpen(false);
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        const yOffset = -96;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
        window.history.pushState(null, "", `#${id}`);
        setActiveId(id);
      }
    });

  };

  const activeSection = sections.find((s) => s.id === activeId) || sections[0];

  return (
    <>
      {/* Mobile Sticky Dropdown Bar */}
      <div
        ref={dropdownRef}
        className="lg:hidden sticky top-20 z-30 bg-slate-50/95 backdrop-blur-sm border-b border-slate-200 py-3 px-4 -mx-4 sm:-mx-6 mb-4 select-none"
      >
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="w-full flex items-center justify-between gap-2 bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-800 shadow-xs cursor-pointer"
        >
          <span className="truncate">
            <span className="text-slate-400 mr-2 uppercase tracking-wider">Jump to:</span>
            <span className="text-[#DC2626]">{activeSection?.label}</span>
          </span>
          <span className={`text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`}>
            &#9662;
          </span>
        </button>

        {isOpen && (
          <nav
            aria-label="Template sections"
            className="mt-2 bg-white border border-slate-200 rounded-xl shadow-lg max-h-72 overflow-y-auto p-2 space-y-1"
          >
            {sections.map((section) => {
              const isActive = activeId === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => scrollToSection(e, section.id)}
                  className={`block px-3 py-2 rounded-lg text-xs transition-colors ${
                    isActive
                      ? "bg-[#DC2626] text-white font-bold shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium"
                  }`}
                >
                  {section.label}
                </a>
              );
            })}
          </nav>
        )}
      </div>

      {/* Desktop Left Sticky Sidebar */}
      <aside className="hidden lg:block w-64 xl:w-72 shrink-0 sticky top-28 self-start">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <p className="text-[11px] font-black uppercase tracking-widest text-slate-400 mb-3">
            Template Navigation
          </p>
          <nav aria-label="On this page" className="space-y-1">
            {sections.map((section) => {
              const isActive = activeId === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => scrollToSection(e, section.id)}
                  className={`block px-3 py-2 rounded-lg text-[11px] tracking-wide transition-colors ${
                    isActive
                      ? "bg-[#DC2626] text-white font-bold shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-semibold"
                  }`}
                >
                  {section.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-5 pt-4 border-t border-slate-100">
            <p className="text-[11px] font-bold text-slate-800 mb-1">
              District Cold Storage or Agro Drive?
            </p>
            <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
              Dispatch advocate-signed RPAD pre-auction &amp; dealer notices in bulk via CSV.
            </p>
            <a
              href="#heading-dual-cta"
              onClick={(e) => scrollToSection(e, "heading-dual-cta")}
              className="block w-full text-center px-3 py-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold transition-colors"
            >
              Launch Notice Desk &rarr;
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
