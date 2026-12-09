import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, CheckCircle2, FileText, Scale, ShieldCheck, Video } from "lucide-react";
import { CONCILIATION_FEE_PER_PARTY } from "@/lib/conciliation-pricing";

const TITLE = "Conciliation Call with Advocates | Legal Recovery";
const DESCRIPTION =
  "Add a conciliation call to your legal notice: two advocates meet the other party on Google Meet, with you, before your police complaint, and press for payment.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://www.legalrecovery.in/conciliation" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://www.legalrecovery.in/conciliation", siteName: "Legal Recovery India", locale: "en_IN", type: "website" },
};

const steps = [
  {
    Icon: FileText,
    title: "Your notices go out as usual",
    body: "Your first legal notice is sent. Once it has gone, you pick a day and time for the call from your dashboard: 11 am to 12 pm or 3 pm to 4 pm, on a day between your second and third notice.",
  },
  {
    Icon: Scale,
    title: "Our advocates send a Conciliation Notice",
    body: "The day after your second notice, Advocate Shrey Arora and Advocate Anuj Anand Malik send the other party a formal Mediation / Conciliation Notice with the date, the time and a joining link, by email and WhatsApp.",
  },
  {
    Icon: Video,
    title: "Everyone meets on Google Meet",
    body: "You, the other party and both advocates join the call from a phone or laptop. The advocates lead the conversation and press for a payment date. You only confirm the facts and say what settlement you would accept.",
  },
  {
    Icon: CheckCircle2,
    title: "Settle, or keep going",
    body: "If the other party agrees to pay, the terms are noted on the call. If they refuse or don't turn up, that is on record, and your third notice and police complaint go ahead on schedule.",
  },
];

const reasons = [
  "A notice can sit unread in an inbox. Two advocates speaking to the other party directly is much harder to ignore.",
  "It shows that you tried to settle before going to the police, which helps your case later.",
  "Nothing slows down. Your notices and police complaint stay on schedule; the call adds pressure in between.",
  "No travel and no court date. It is a one-hour video call.",
];

const faqs = [
  { q: "What is conciliation?", a: "A formal, structured conversation to settle a money dispute without going to court. It is a recognised process under the Arbitration and Conciliation Act, 1996. Here it happens on a video call with our advocates." },
  { q: "Who joins the call?", a: "You, the person or company that owes you, Advocate Shrey Arora and Advocate Anuj Anand Malik." },
  { q: "What if the other party doesn't join?", a: "Their refusal is on record. Your third notice and the police complaint go out on their usual dates." },
  { q: "Do I need a Google account?", a: "No. You get a personal joining link by email and WhatsApp, and a Google Calendar invite. The link opens the call 15 minutes before it starts." },
  { q: "Can I change the time?", a: "Yes, from your dashboard, until the Conciliation Notice is sent. If you don't pick a time, we book the earliest free slot for you." },
  { q: "When can I add it?", a: "At checkout, or later from your dashboard until your second notice goes out." },
];

export default function ConciliationPage() {
  return (
    <main className="bg-[#FAFAFA] text-[#111827]">
      <section className="max-w-4xl mx-auto px-5 pt-28 pb-12">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#DC2626] bg-red-50 border border-red-100 rounded-full px-3 py-1">
          <Scale className="w-3.5 h-3.5" /> Add-on · ₹{CONCILIATION_FEE_PER_PARTY} per party
        </span>
        <h1 className="mt-4 text-3xl sm:text-5xl font-black leading-tight">
          Two advocates. One video call. <span className="text-[#DC2626]">Before the police complaint.</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg font-semibold text-slate-600 max-w-2xl leading-relaxed">
          Conciliation adds a step between your legal notices: our advocates sit the other party down on Google Meet, with you on the
          call, and press them to pay.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-5 pb-12">
        <h2 className="text-xl sm:text-2xl font-black mb-5">How it works</h2>
        <ol className="grid sm:grid-cols-2 gap-4">
          {steps.map(({ Icon, title, body }, i) => (
            <li key={title} className="bg-white border border-[#E5E7EB] rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-9 h-9 rounded-full bg-red-50 border border-red-100 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-[#DC2626]" />
                </span>
                <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">Step {i + 1}</span>
              </div>
              <h3 className="font-black text-base">{title}</h3>
              <p className="mt-1.5 text-sm font-semibold text-slate-600 leading-relaxed">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="max-w-4xl mx-auto px-5 pb-12">
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 sm:p-6">
          <h2 className="text-lg font-black flex items-center gap-2 mb-4">
            <CalendarClock className="w-5 h-5 text-[#DC2626]" /> Where it fits
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center text-[11px] font-black">
            {[
              ["Day 0", "1st notice"],
              ["Day 7", "2nd notice"],
              ["Day 8", "Conciliation notice"],
              ["Day 9–13", "Video call"],
              ["Day 14", "3rd notice"],
              ["Day 21", "Police complaint"],
            ].map(([day, label], i) => (
              <div key={label} className={`rounded-xl border p-2.5 ${i === 2 || i === 3 ? "border-[#DC2626] bg-red-50 text-[#DC2626]" : "border-[#E5E7EB] bg-[#F9FAFB]"}`}>
                <div className="text-slate-400">{day}</div>
                <div className="mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 pb-12">
        <h2 className="text-xl sm:text-2xl font-black mb-4">Why it helps</h2>
        <ul className="space-y-3">
          {reasons.map(r => (
            <li key={r} className="flex gap-3 text-sm sm:text-base font-semibold text-slate-700 leading-relaxed">
              <ShieldCheck className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" /> {r}
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-4xl mx-auto px-5 pb-12">
        <h2 className="text-xl sm:text-2xl font-black mb-4">Questions</h2>
        <div className="divide-y divide-[#E5E7EB] bg-white border border-[#E5E7EB] rounded-2xl">
          {faqs.map(f => (
            <details key={f.q} className="group p-5">
              <summary className="font-black cursor-pointer list-none flex justify-between gap-4">
                {f.q} <span className="text-[#DC2626] group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-2 text-sm font-semibold text-slate-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 pb-20">
        <div className="bg-[#111827] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-lg font-black">₹{CONCILIATION_FEE_PER_PARTY} for each party</p>
            <p className="text-sm text-slate-300 font-semibold mt-1">Tick &ldquo;Add a conciliation call&rdquo; at checkout, or add it later from your dashboard.</p>
          </div>
          <Link href="/recover-my-money" className="px-5 py-3 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] font-black text-sm text-center">
            Start recovery
          </Link>
        </div>
      </section>
    </main>
  );
}
