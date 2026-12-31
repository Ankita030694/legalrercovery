"use client";

import { useState } from "react";
import Link from "next/link";

const NOTICE_DAYS = 30;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Reads "YYYY-MM-DD" as a local date (new Date(string) would read it as UTC). */
function parseLocalDate(value: string): Date | null {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? null : date;
}

const formatDate = (date: Date) =>
  date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

/** The last day to send the Section 138 demand: 30 days after the bank's return memo reaches you. */
export default function ChequeNoticeDeadline() {
  const [memoDate, setMemoDate] = useState("");

  const received = parseLocalDate(memoDate);
  let result: { tone: "ok" | "late" | "invalid"; title: string; detail: string } | null = null;

  if (received) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const deadline = new Date(received);
    deadline.setDate(deadline.getDate() + NOTICE_DAYS);
    const daysLeft = Math.round((deadline.getTime() - today.getTime()) / MS_PER_DAY);

    if (received > today) {
      result = {
        tone: "invalid",
        title: "That date is in the future",
        detail: "Enter the date you received the return memo from your bank.",
      };
    } else if (daysLeft >= 0) {
      result = {
        tone: "ok",
        title: `Send the notice by ${formatDate(deadline)}`,
        detail: `${
          daysLeft === 0 ? "Today is the last day." : `${daysLeft} ${daysLeft === 1 ? "day" : "days"} left.`
        } The drawer then has 15 days from receiving it to pay.`,
      };
    } else {
      result = {
        tone: "late",
        title: `The 30 days ended on ${formatDate(deadline)}`,
        detail:
          "A Section 138 complaint on this return may no longer be possible. If the cheque is still within 3 months of its date, ask an advocate about presenting it again. A civil claim for the money can still be open.",
      };
    }
  }

  return (
    <section aria-labelledby="cheque-deadline-title" className="border-b border-slate-200 bg-slate-50 px-4 py-8 sm:py-10">
      <div className="mx-auto w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm sm:p-7">
        <h2 id="cheque-deadline-title" className="text-xl font-black tracking-tight text-[#111827] sm:text-2xl">
          When is the last day to send a cheque bounce notice?
        </h2>
        <p className="mt-2 text-sm font-medium leading-relaxed text-slate-700">
          Section 138 needs a written demand for the cheque amount within 30 days of the bank telling you the cheque
          bounced.
        </p>
        <label htmlFor="cheque-memo-date" className="mt-5 block text-sm font-bold text-[#111827]">
          Date you received the cheque return memo
        </label>
        <input
          id="cheque-memo-date"
          type="date"
          value={memoDate}
          onChange={(e) => setMemoDate(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-semibold text-[#111827] focus:outline-none focus:ring-4 focus:ring-[#DC2626]/15 sm:max-w-xs"
        />
        <div aria-live="polite">
          {result && (
            <div
              className={`mt-4 rounded-xl border px-4 py-3 ${
                result.tone === "ok" ? "border-emerald-200 bg-emerald-50" : "border-red-200 bg-red-50"
              }`}
            >
              <p className="text-base font-black text-[#111827]">{result.title}</p>
              <p className="mt-1 text-sm font-medium leading-relaxed text-slate-700">{result.detail}</p>
            </div>
          )}
        </div>
        <p className="mt-4 text-sm font-medium text-slate-600">
          For the payment and court filing dates as well, use the{" "}
          <Link
            href="/tools/cheque-bounce-deadline-calculator"
            className="font-bold text-[#DC2626] underline underline-offset-2"
          >
            full cheque bounce deadline calculator
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
