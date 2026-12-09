"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { CalendarClock, CheckCircle2, ChevronDown, Loader2, Scale, Video } from "lucide-react";
import { CONCILIATION_FEE_PER_PARTY } from "@/lib/conciliation-pricing";
import { ConciliationExplainer } from "@/components/ConciliationChoice";

interface SlotOption {
  date: string;
  slotId: string;
  label: string;
  startAt: string;
  available: boolean;
  mine: boolean;
}

interface ConciliationState {
  status: string;
  booking: { date: string; slotId: string; startAt: string; endAt: string; pickedBy: string } | null;
  noticeSentAt: string | null;
  joinUrl?: string | null;
  joinCodes?: { client?: string };
}

interface ApiState {
  canAdd: boolean;
  advocates: string;
  conciliation: ConciliationState | null;
  noticeDueAt: string | null;
  slots: SlotOption[];
}

const dayLabel = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const longDay = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const timeLabel = (slotId: string) => (slotId === "1100" ? "11:00 am – 12:00 pm" : slotId === "1500" ? "3:00 pm – 4:00 pm" : slotId);
const istDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

function submitPayU(action: string, fields: Record<string, string>) {
  const form = document.createElement("form");
  form.method = "POST";
  form.action = action;
  Object.entries(fields).forEach(([k, v]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = k;
    input.value = v ?? "";
    form.appendChild(input);
  });
  document.body.appendChild(form);
  form.submit();
}

/**
 * The conciliation add-on on a case card: an offer before notice 2, then the slot picker,
 * then the call's date and the user's join link.
 */
export const CaseConciliationPanel: React.FC<{ caseDoc: any; onChanged?: () => void }> = ({ caseDoc, onChanged }) => {
  const caseId = String(caseDoc.id || caseDoc._id);
  const con = caseDoc.conciliation as ConciliationState | undefined;
  const step = Number(caseDoc.currentStep) || 1;
  const isGeneral = (caseDoc.category || "general-recovery") !== "loan-recovery";
  const canAdd = isGeneral && caseDoc.status === "active" && !con && step <= 2;
  const picking = Boolean(con && ["awaiting_slot", "booked"].includes(con.status));

  const [api, setApi] = useState<ApiState | null>(null);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [justPaid, setJustPaid] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("conciliation") === "paid" && params.get("case") === caseId) setJustPaid(true);
  }, [caseId]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/conciliation?caseId=${caseId}&_t=${Date.now()}`);
      const json = await res.json();
      if (res.ok && json.success) setApi(json);
    } finally {
      setLoading(false);
    }
  }, [caseId]);

  useEffect(() => {
    if (picking && step >= 2) load();
  }, [picking, step, load]);

  const slotsByDay = useMemo(() => {
    const days = new Map<string, SlotOption[]>();
    for (const s of api?.slots || []) days.set(s.date, [...(days.get(s.date) || []), s]);
    return Array.from(days.entries());
  }, [api]);

  if (!isGeneral || (!con && !canAdd)) return null;

  const buy = async () => {
    setBusy("buy");
    setError(null);
    try {
      const res = await fetch("/api/conciliation/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ caseId }),
      });
      const json = await res.json();
      if (!res.ok || !json.fields) throw new Error(json.error || "Could not start the payment.");
      submitPayU(json.action, json.fields);
    } catch (e: any) {
      setError(e.message);
      setBusy(null);
    }
  };

  const pick = async (slot: SlotOption) => {
    if (!slot.available || slot.mine) return;
    setBusy(`${slot.date}_${slot.slotId}`);
    setError(null);
    try {
      const res = await fetch("/api/conciliation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ caseId, date: slot.date, slotId: slot.slotId }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error || "Could not book that slot.");
        await load();
      } else {
        setApi(json);
        onChanged?.();
      }
    } finally {
      setBusy(null);
    }
  };

  const shell = (children: React.ReactNode) => (
    <div className="mt-4 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-4" onClick={e => e.stopPropagation()}>
      <div className="flex items-center gap-2 mb-2">
        <span className="w-7 h-7 rounded-full bg-red-50 border border-red-100 flex items-center justify-center">
          <Scale className="w-3.5 h-3.5 text-[#DC2626]" />
        </span>
        <span className="text-[10px] sm:text-[11px] font-black uppercase text-slate-500 tracking-wider">Conciliation call</span>
      </div>
      {justPaid && (
        <p className="mb-2 text-xs font-bold text-[#047857] flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5" /> Payment received. Conciliation is added to this case.
        </p>
      )}
      {children}
      {error && <p className="mt-2 text-xs font-semibold text-[#DC2626]">{error}</p>}
    </div>
  );

  // Not bought yet: the offer
  if (!con) {
    return shell(
      <>
        <p className="text-sm font-black text-[#111827]">Get two advocates to talk to {caseDoc.defaulterName} directly</p>
        <p className="text-xs font-semibold text-slate-500 mt-1 leading-relaxed">
          Before your police complaint, Advocate Shrey Arora and Advocate Anuj Anand Malik meet {caseDoc.defaulterName} on a
          video call, with you, and press for payment. Available until your second notice goes out.
        </p>
        <button
          type="button"
          onClick={() => setShowDetails(d => !d)}
          className="mt-2 text-[12px] font-bold text-[#DC2626] hover:text-[#B91C1C] flex items-center gap-1 cursor-pointer"
        >
          What is conciliation and how does it work?
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showDetails ? "rotate-180" : ""}`} />
        </button>
        {showDetails && (
          <div className="mt-2 rounded-xl border border-[#E5E7EB] bg-white p-3">
            <ConciliationExplainer compact />
          </div>
        )}
        <button
          type="button"
          onClick={buy}
          disabled={busy === "buy"}
          className="mt-3 px-4 py-2 text-xs font-black text-white bg-[#DC2626] hover:bg-[#B91C1C] disabled:bg-slate-300 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
        >
          {busy === "buy" ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Scale className="w-3.5 h-3.5" />}
          Add conciliation for ₹{CONCILIATION_FEE_PER_PARTY}
        </button>
      </>
    );
  }

  const state = api?.conciliation || con;
  const booking = state.booking;
  const joinLink = state.joinUrl || (con.joinCodes?.client ? `/j/${con.joinCodes.client}` : null);

  if (picking) {
    if (step < 2) {
      return shell(
        <p className="text-xs font-semibold text-slate-600 leading-relaxed">
          Paid. Once your first notice goes out, you can pick a day and time for the call here. It will be on a day between
          your second and third notice, 11 am – 12 pm or 3 pm – 4 pm.
        </p>
      );
    }
    return shell(
      <>
        {booking ? (
          <p className="text-sm font-black text-[#111827] flex items-center gap-1.5">
            <CalendarClock className="w-4 h-4 text-[#DC2626]" />
            {longDay(booking.date)}, {timeLabel(booking.slotId)}
          </p>
        ) : (
          <p className="text-sm font-black text-[#111827]">Pick a day and time for the call</p>
        )}
        <p className="text-xs font-semibold text-slate-500 mt-1 leading-relaxed">
          {booking ? "You can change it until the conciliation notice goes out" : "If you don't pick, we book the earliest free slot when the notice goes out"}
          {api?.noticeDueAt ? ` (around ${istDateTime(api.noticeDueAt)}).` : "."} Times are India time.
        </p>
        {loading && !api ? (
          <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Loading free slots…
          </div>
        ) : slotsByDay.length === 0 ? (
          <p className="mt-3 text-xs font-semibold text-slate-500">No slots to show yet.</p>
        ) : (
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {slotsByDay.map(([date, slots]) => (
              <div key={date} className="rounded-xl border border-[#E5E7EB] bg-white p-2.5">
                <p className="text-[11px] font-black text-[#111827] mb-1.5">{dayLabel(date)}</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {slots.map(s => {
                    const key = `${s.date}_${s.slotId}`;
                    return (
                      <button
                        key={key}
                        type="button"
                        disabled={!s.available || busy !== null}
                        onClick={() => pick(s)}
                        className={`px-2 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                          s.mine
                            ? "border-[#DC2626] bg-red-50 text-[#DC2626]"
                            : s.available
                            ? "border-[#E5E7EB] bg-[#F9FAFB] text-[#111827] hover:border-slate-400 cursor-pointer"
                            : "border-[#E5E7EB] bg-slate-100 text-slate-400 line-through cursor-not-allowed"
                        }`}
                      >
                        {busy === key ? <Loader2 className="w-3 h-3 animate-spin mx-auto" /> : s.slotId === "1100" ? "11 am" : "3 pm"}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </>
    );
  }

  if (state.status === "notice_sent" && booking) {
    return shell(
      <>
        <p className="text-sm font-black text-[#111827] flex items-center gap-1.5">
          <CalendarClock className="w-4 h-4 text-[#DC2626]" />
          {longDay(booking.date)}, {timeLabel(booking.slotId)}
        </p>
        <p className="text-xs font-semibold text-slate-500 mt-1 leading-relaxed">
          The conciliation notice went to {caseDoc.defaulterName}
          {state.noticeSentAt ? ` on ${istDateTime(state.noticeSentAt)}` : ""}. You also got a Google Calendar invite. Your link
          opens the call 15 minutes before it starts.
        </p>
        {joinLink && (
          <a
            href={joinLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex px-4 py-2 text-xs font-black text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-xl items-center gap-1.5"
          >
            <Video className="w-3.5 h-3.5" /> Join the call
          </a>
        )}
      </>
    );
  }

  if (state.status === "completed" && booking) {
    return shell(
      <p className="text-xs font-semibold text-slate-600">
        The conciliation call was held on {longDay(booking.date)}, {timeLabel(booking.slotId)}.
      </p>
    );
  }

  return shell(
    <p className="text-xs font-semibold text-slate-600 leading-relaxed">
      {state.status === "cancelled"
        ? "This case was stopped before the conciliation notice went out."
        : "We couldn't fit the call in before your third notice. Our team will contact you to arrange it."}
    </p>
  );
};
