"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AlertCircle, CalendarCheck, CheckCircle2, ExternalLink, Loader2, Play, RefreshCw, Scale } from "lucide-react";

interface Row {
  id: string;
  caseId: string;
  clientName: string;
  clientPhone: string;
  accusedName: string;
  accusedPhone: string;
  accusedEmail: string;
  amount: number;
  caseStatus: string;
  currentStep: number;
  status: string;
  source: string;
  purchasedAt: string;
  booking: { date: string; slotId: string; startAt: string; pickedBy: string } | null;
  noticeSentAt: string | null;
  delivery: { email: boolean; whatsapp: boolean; emailSkipped?: boolean } | null;
  meetUrl: string | null;
  advocatesLink: string | null;
  lastError: string | null;
  opens: Record<string, { count: number; last: string | null }>;
}

const STATUS: Record<string, { label: string; cls: string }> = {
  awaiting_slot: { label: "Waiting for slot", cls: "bg-amber-50 text-amber-700 border-amber-200" },
  booked: { label: "Slot booked", cls: "bg-blue-50 text-blue-700 border-blue-200" },
  sending: { label: "Sending", cls: "bg-blue-50 text-blue-700 border-blue-200" },
  notice_sent: { label: "Notice sent", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  completed: { label: "Call done", cls: "bg-slate-100 text-slate-600 border-slate-200" },
  cancelled: { label: "Cancelled", cls: "bg-slate-100 text-slate-500 border-slate-200" },
  unschedulable: { label: "Needs a person", cls: "bg-red-50 text-red-700 border-red-200" },
};

const when = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }) : "—";
const callTime = (b: Row["booking"]) =>
  b
    ? `${new Date(`${b.date}T00:00:00Z`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" })}, ${b.slotId === "1100" ? "11 am" : "3 pm"}`
    : "Not picked";

export default function ConciliationsAdminPage() {
  const [rows, setRows] = useState<Row[]>([]);
  const [google, setGoogle] = useState<{ email: string; connectedAt: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [runResult, setRunResult] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetch(`/api/admin/conciliations?_t=${Date.now()}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not load conciliation calls.");
      setRows(json.cases);
      setGoogle(json.google);
    } catch (e: any) {
      setLoadError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const runNow = async () => {
    setRunning(true);
    setRunResult(null);
    try {
      const res = await fetch("/api/admin/conciliations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "run" }) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Run failed.");
      const r = json.result;
      setRunResult(
        `Notices sent: ${r.noticesSent}, auto-booked: ${r.autoBooked}, reminders: ${r.reminded}, completed: ${r.completed}, cancelled: ${r.cancelled}` +
          (r.problems.length ? `. Problems: ${r.problems.join("; ")}` : "")
      );
      await load();
    } catch (e: any) {
      setRunResult(e.message);
    } finally {
      setRunning(false);
    }
  };

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const r of rows) c[r.status] = (c[r.status] || 0) + 1;
    return c;
  }, [rows]);
  const shown = filter === "all" ? rows : rows.filter(r => r.status === filter);

  return (
    <div className="space-y-6 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Scale className="w-6 h-6 text-[#DC2626]" /> Conciliation Calls
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Cases with the ₹699 add-on. The scheduler runs every 15 minutes: notice the day after notice 2, reminder on the day.
          </p>
        </div>
        <div className="flex gap-2 self-start sm:self-center">
          <button
            onClick={load}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button
            onClick={runNow}
            disabled={running}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-black text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-xl cursor-pointer disabled:opacity-50"
          >
            {running ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />} Run scheduler now
          </button>
        </div>
      </div>

      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border ${google ? "bg-white border-slate-200" : "bg-red-50 border-red-200"}`}>
        <div className="flex items-center gap-3">
          <CalendarCheck className={`w-5 h-5 ${google ? "text-emerald-600" : "text-red-600"}`} />
          <div>
            <div className="text-sm font-black text-slate-900">Google Calendar {google ? "connected" : "not connected"}</div>
            <div className="text-xs font-semibold text-slate-500">
              {google
                ? `Calls are created on ${google.email} (since ${when(google.connectedAt)}). Host each call signed in to this account so you can let people in.`
                : "Meet links can't be created until the conciliation Gmail is connected."}
            </div>
          </div>
        </div>
        <a
          href="/api/admin/google-calendar/connect"
          className="self-start sm:self-center px-4 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50"
        >
          {google ? "Reconnect" : "Connect Gmail"}
        </a>
      </div>

      {runResult && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" /> {runResult}
        </div>
      )}
      {loadError && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" /> {loadError}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {[["all", `All (${rows.length})`], ...Object.entries(STATUS).filter(([k]) => counts[k]).map(([k, v]) => [k, `${v.label} (${counts[k]})`])].map(([k, label]) => (
          <button
            key={k}
            onClick={() => setFilter(k)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${filter === k ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-500 font-black uppercase tracking-wider text-[10px]">
            <tr>
              <th className="px-4 py-3">Case</th>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Accused</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Call</th>
              <th className="px-4 py-3">Notice</th>
              <th className="px-4 py-3">Link opens</th>
              <th className="px-4 py-3">Join</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading && rows.length === 0 ? (
              <tr><td colSpan={8} className="px-4 py-10 text-center text-slate-400 font-bold"><Loader2 className="w-4 h-4 animate-spin inline" /> Loading…</td></tr>
            ) : shown.length === 0 ? (
              <tr><td colSpan={8} className="px-4 py-10 text-center text-slate-400 font-bold">No conciliation calls yet.</td></tr>
            ) : (
              shown.map(r => {
                const st = STATUS[r.status] || { label: r.status, cls: "bg-slate-100 text-slate-600 border-slate-200" };
                return (
                  <tr key={r.id} className="align-top">
                    <td className="px-4 py-3">
                      <div className="font-black text-slate-900">{r.caseId}</div>
                      <div className="text-slate-400 font-semibold">₹{Number(r.amount || 0).toLocaleString("en-IN")} · step {r.currentStep} · {r.caseStatus}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-bold text-slate-800">{r.clientName}</div>
                      <div className="text-slate-400 font-semibold">{r.clientPhone}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-bold text-slate-800">{r.accusedName}</div>
                      <div className="text-slate-400 font-semibold">{r.accusedPhone}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-black uppercase ${st.cls}`}>{st.label}</span>
                      {r.lastError && <div className="mt-1 text-[11px] font-semibold text-red-600 max-w-[220px]">{r.lastError}</div>}
                    </td>
                    <td className="px-4 py-3 font-bold text-slate-800">
                      {callTime(r.booking)}
                      {r.booking && <div className="text-slate-400 font-semibold">picked by {r.booking.pickedBy}</div>}
                    </td>
                    <td className="px-4 py-3 text-slate-600 font-semibold">
                      {r.noticeSentAt ? when(r.noticeSentAt) : "—"}
                      {r.delivery && (
                        <div className="text-slate-400">
                          Email {r.delivery.emailSkipped ? "none on file" : r.delivery.email ? "✓" : "✗"} · WhatsApp {r.delivery.whatsapp ? "✓" : "✗"}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-600 font-semibold whitespace-nowrap">
                      {["client", "accused", "advocates"].map(p => (
                        <div key={p}>
                          {p}: {r.opens[p]?.count ?? 0}
                        </div>
                      ))}
                    </td>
                    <td className="px-4 py-3">
                      {r.advocatesLink ? (
                        <a href={r.advocatesLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-bold text-[#DC2626] hover:underline">
                          Join <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        "—"
                      )}
                      {r.meetUrl && <div className="text-slate-400 font-semibold mt-1">{r.meetUrl.replace("https://", "")}</div>}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
