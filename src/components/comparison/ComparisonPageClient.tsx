"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ExternalLink } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import PlanOptions from "@/components/PlanOptions";
import { PaymentModal } from "@/components/PaymentModal";
import StartNoticeBlock from "@/components/StartNoticeBlock";
import {
  COMPARISON_HUB_PATH,
  COMPARISON_PAGES,
  type ComparisonPageData,
} from "@/lib/comparison-pages";

const LINK_PATTERN = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Renders text that may contain [label](href) links. */
function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK_PATTERN)) {
    const [whole, label, href] = match;
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      href.startsWith("/") ? (
        <Link key={start} href={href} className="font-semibold text-[#DC2626] underline underline-offset-2">
          {label}
        </Link>
      ) : (
        <a
          key={start}
          href={href}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="font-semibold text-[#DC2626] underline underline-offset-2"
        >
          {label}
        </a>
      ),
    );
    last = start + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** With one source per competitor column, each column cites only its own source. */
function refsForColumn(refs: number[] | undefined, competitorColumns: number, column: number) {
  if (!refs) return undefined;
  return competitorColumns > 1 && refs.length === competitorColumns ? [refs[column - 1]] : refs;
}

function SourceRefs({ refs }: { refs?: number[] }) {
  if (!refs?.length) return null;
  return (
    <sup className="ml-1 whitespace-nowrap text-[10px] font-bold text-slate-400">
      {refs.map((n, i) => (
        <a key={n} href={`#source-${n}`} className="hover:text-[#DC2626]">
          [{n}]{i < refs.length - 1 ? " " : ""}
        </a>
      ))}
    </sup>
  );
}

function PointList({ title, points, tone }: { title: string; points: string[]; tone: "ours" | "other" }) {
  const ours = tone === "ours";
  return (
    <div
      className={`rounded-2xl border p-5 sm:p-6 ${
        ours ? "border-red-200 bg-red-50/40" : "border-slate-200 bg-white"
      }`}
    >
      <h3 className="text-base font-black tracking-tight text-[#111827] sm:text-lg">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {points.map((point) => (
          <li key={point} className="flex items-start gap-2.5 text-[14px] font-medium leading-relaxed text-slate-700">
            <Check
              className={`mt-1 h-4 w-4 shrink-0 stroke-[3] ${ours ? "text-[#DC2626]" : "text-slate-400"}`}
            />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ComparisonPageClient({ page }: { page: ComparisonPageData }) {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const related = COMPARISON_PAGES.filter((p) => p.slug !== page.slug);
  const tocItems = [
    { id: "quick-answer", title: "Quick answer" },
    { id: "comparison-table", title: "Comparison table" },
    ...page.sections.map((s) => ({ id: s.id, title: s.title })),
    { id: "which-to-choose", title: "Which to choose" },
    { id: "price", title: "LegalRecovery price" },
    { id: "faqs", title: "Questions" },
    { id: "sources", title: "Sources" },
  ];

  return (
    <main className="min-h-screen bg-[#F8F9FB] text-left font-sans text-slate-800">
      <header className="relative overflow-hidden border-b border-slate-900 bg-gradient-to-br from-[#111827] via-[#0F172A] to-[#020617] pb-14 pt-28 text-white md:pb-20 md:pt-36">
        <div className="absolute left-0 top-0 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DC2626] opacity-20 blur-[100px]" />
        <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
          <span className="mb-4 inline-block rounded-full border border-[#DC2626]/20 bg-red-950/30 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-[#DC2626]">
            {page.eyebrow}
          </span>
          <h1 className="text-3xl font-black leading-tight tracking-tight md:text-5xl">{page.h1}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm font-medium leading-relaxed text-slate-300 md:text-lg">
            {page.subtitle}
          </p>
          <p className="mt-6 text-xs font-semibold text-slate-400">
            By the LegalRecovery team · Facts last checked on{" "}
            <time dateTime={page.lastCheckedIso}>{page.lastChecked}</time>
          </p>
        </div>
      </header>

      {page.startBlockHeading && <StartNoticeBlock heading={page.startBlockHeading} />}

      <div className="mx-auto w-full max-w-4xl px-4 py-8 md:px-6 md:py-10">
        <Breadcrumbs
          items={[
            { label: "Compare legal notice services", href: COMPARISON_HUB_PATH },
            { label: page.breadcrumb },
          ]}
        />

        {/* Quick answer */}
        <section
          id="quick-answer"
          className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
        >
          <h2 className="text-lg font-black tracking-tight text-[#111827] sm:text-xl">Quick answer: {page.breadcrumb}</h2>
          <ul className="mt-4 space-y-3">
            {page.quickAnswer.map((point) => (
              <li key={point} className="flex items-start gap-3 text-[15px] font-medium leading-relaxed text-slate-700">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            data-cta="comparison_quick_answer"
            onClick={() => setIsPaymentModalOpen(true)}
            className="mt-6 rounded-xl bg-[#DC2626] px-5 py-3 text-sm font-black text-white transition-colors hover:bg-[#B91C1C]"
          >
            Start Recovery for ₹999
          </button>
        </section>

        {/* On this page */}
        <nav aria-label="On this page" className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-black uppercase tracking-wider text-slate-400">On this page</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {tocItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-[13px] font-bold text-slate-600 hover:text-[#DC2626]">
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Comparison table */}
        <section id="comparison-table" className="mt-10 scroll-mt-28">
          <h2 className="text-xl font-black tracking-tight text-[#111827] sm:text-2xl">{page.tableTitle}</h2>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[560px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="bg-[#111827] text-white">
                  <th scope="col" className="w-[22%] p-3.5 text-xs font-black uppercase tracking-wider">
                    <span className="sr-only">What is compared</span>
                  </th>
                  {page.columns.map((column, i) => (
                    <th
                      key={column}
                      scope="col"
                      className={`p-3.5 text-sm font-black ${i === 0 ? "bg-[#DC2626]" : ""}`}
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {page.rows.map((row) => (
                  <tr key={row.label} className="border-t border-slate-200 align-top">
                    <th scope="row" className="bg-slate-50 p-3.5 text-[13px] font-extrabold text-[#111827]">
                      {row.label}
                    </th>
                    {row.values.map((value, i) => (
                      <td
                        key={`${row.label}-${i}`}
                        className={`p-3.5 font-medium leading-relaxed text-slate-700 ${
                          i === 0 ? "bg-red-50/40" : ""
                        }`}
                      >
                        {value}
                        {i > 0 && <SourceRefs refs={refsForColumn(row.refs, row.values.length - 1, i)} />}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[12.5px] font-medium leading-relaxed text-slate-500">
            {page.tableNote} Numbers in brackets link to the sources at the end of this page, last checked on{" "}
            {page.lastChecked}.
          </p>
        </section>

        {/* Prose sections */}
        {page.sections.map((section) => (
          <section key={section.id} id={section.id} className="mt-10 scroll-mt-28">
            <h2 className="text-xl font-black tracking-tight text-[#111827] sm:text-2xl">{section.title}</h2>
            <div className="mt-4 space-y-4">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-[15.5px] leading-[1.75] text-slate-700">
                  <RichText text={paragraph} />
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2.5 pl-1">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-[15.5px] leading-[1.7] text-slate-700">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]" />
                      <span>
                        <RichText text={bullet} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        {/* Which to choose */}
        <section id="which-to-choose" className="mt-10 scroll-mt-28">
          <h2 className="text-xl font-black tracking-tight text-[#111827] sm:text-2xl">Which to choose</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <PointList title={page.otherBetter.title} points={page.otherBetter.points} tone="other" />
            <PointList title={page.oursBetter.title} points={page.oursBetter.points} tone="ours" />
          </div>
        </section>

        {/* Price box */}
        <section id="price" className="mt-12 scroll-mt-28">
          <h2 className="text-xl font-black tracking-tight text-[#111827] sm:text-2xl">
            LegalRecovery price: ₹999 per opposing party
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.75] text-slate-700">
            One plan, with two optional add-ons you can choose at checkout. There is no commission on the money
            you recover.
          </p>
          <div className="mt-6">
            <PlanOptions onStart={() => setIsPaymentModalOpen(true)} />
          </div>
        </section>

        {/* FAQs */}
        <section id="faqs" className="mt-12 scroll-mt-28">
          <h2 className="text-xl font-black tracking-tight text-[#111827] sm:text-2xl">Questions people ask</h2>
          <div className="mt-5 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {page.faqs.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div key={faq.question}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="flex w-full items-center justify-between gap-4 p-4 text-left text-[15px] font-extrabold text-[#111827] sm:p-5"
                    >
                      <span>{faq.question}</span>
                      <span className="shrink-0 text-xl font-black text-[#DC2626]">{open ? "−" : "+"}</span>
                    </button>
                  </h3>
                  <div className={open ? "px-4 pb-5 sm:px-5" : "hidden"}>
                    <p className="text-[15px] leading-[1.75] text-slate-700">
                      <RichText text={faq.answer} />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Sources and disclosure */}
        <section id="sources" className="mt-12 scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <h2 className="text-lg font-black tracking-tight text-[#111827] sm:text-xl">Sources</h2>
          <p className="mt-2 text-[13.5px] font-medium text-slate-500">
            Each page below was read on {page.lastChecked}.
          </p>
          <ol className="mt-4 space-y-2.5">
            {page.sources.map((source, i) => (
              <li key={source.url} id={`source-${i + 1}`} className="flex scroll-mt-28 items-start gap-2 text-[14px]">
                <span className="font-bold text-slate-400">[{i + 1}]</span>
                <a
                  href={source.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#111827] underline underline-offset-2 hover:text-[#DC2626]"
                >
                  {source.label}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-5 border-t border-slate-100 pt-4 text-[13px] leading-relaxed text-slate-500">
            {page.disclosure}
          </p>
        </section>

        {/* Related comparisons */}
        <section className="mt-12">
          <h2 className="text-lg font-black tracking-tight text-[#111827] sm:text-xl">More comparisons</h2>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {related.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/${p.slug}`}
                  className="block h-full rounded-xl border border-slate-200 bg-white p-4 text-[14px] font-bold text-[#111827] transition-colors hover:border-[#DC2626] hover:text-[#DC2626]"
                >
                  {p.h1}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={COMPARISON_HUB_PATH}
                className="block h-full rounded-xl border border-slate-200 bg-white p-4 text-[14px] font-bold text-[#111827] transition-colors hover:border-[#DC2626] hover:text-[#DC2626]"
              >
                All online legal notice platforms compared
              </Link>
            </li>
          </ul>
        </section>
      </div>

      <PaymentModal isOpen={isPaymentModalOpen} onClose={() => setIsPaymentModalOpen(false)} />
    </main>
  );
}
