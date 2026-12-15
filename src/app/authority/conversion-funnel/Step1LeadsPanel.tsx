"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Check, ChevronDown, ChevronUp, ClipboardList, Loader2, MessageSquare, Phone, RefreshCw, RotateCcw } from "lucide-react";
import { ATTRIBUTION_CHANNELS } from "@/lib/attribution";

/* People who filled the first screen of the sign-up form (name, phone, what to recover) and left
   before entering an email. They are not in the funnel table and get no automated messages. */

interface Step1Lead {
  id: string;
  name: string;
  phone: string;
  recoveryLabel: string;
  channel: string | null;
  page: string | null;
  firstSeenAt: string | null;
  lastSeenAt: string | null;
  doneAt: string | null;
  doneBy: string | null;
}

interface Step1Data {
  days: number;
  items: Step1Lead[];
  counts: { saved: number; wentOn: number; toFollowUp: number; done: number };
}

const COLLAPSED_KEY = "lr_funnel_step1_panel_collapsed";

function timeAgo(iso: string | null): string {
  if (!iso) return "—";
  const minutes = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 48) return `${hours} h ago`;
  return `${Math.round(hours / 24)} days ago`;
}

const channelLabel = (channel: string | null) =>
  channel ? ATTRIBUTION_CHANNELS.find((c) => c.value === channel)?.label || channel : "Source not tracked";

export default function Step1LeadsPanel() {
  const [data, setData] = useState<Step1Data | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [days, setDays] = useState(30);
  const [showDone, setShowDone] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  // Whole panel folded away or open; remembered on this browser
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      setCollapsed(window.localStorage.getItem(COLLAPSED_KEY) === "1");
    } catch {
      // storage blocked: stay open
    }
  }, []);

  const toggleCollapsed = () => {
    const next = !collapsed;
    setCollapsed(next);
    try {
      window.localStorage.setItem(COLLAPSED_KEY, next ? "1" : "0");
    } catch {
      // ignore
    }
  };

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/step1-leads?days=${days}`, { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not load the step 1 leads");
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load the step 1 leads");
    } finally {
      setLoading(false);
    }
  }, [days]);

  useEffect(() => {
    load();
  }, [load]);

  const setDone = async (lead: Step1Lead, done: boolean) => {
    setBusyId(lead.id);
    setError(null);
    try {
      const res = await fetch("/api/admin/step1-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: done ? "done" : "reopen", id: lead.id }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Could not update the lead");
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not update the lead");
    } finally {
      setBusyId(null);
    }
  };

  const counts = data?.counts || { saved: 0, wentOn: 0, toFollowUp: 0, done: 0 };
  const items = (data?.items || []).filter((item) => showDone || !item.doneAt);
  const visible = showAll ? items : items.slice(0, 15);

  return (
    <section className="mb-8 bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 text-left" data-panel="step1-leads">
      <div className={`flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${collapsed ? "" : "mb-5"}`}>
        <div>
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-expanded={!collapsed}
            aria-controls="step1-leads-panel-body"
            title={collapsed ? "Show the step 1 leads" : "Hide the step 1 leads"}
            className="flex items-center gap-2 text-left cursor-pointer"
          >
            <ClipboardList className="w-5 h-5 text-[#DC2626] shrink-0" />
            <h2 className="text-lg font-black text-[#111827]">Sign-up form: left after the first screen</h2>
            <span className="inline-flex items-center gap-1 text-[11px] font-black px-2.5 py-1 rounded-full border border-slate-200 bg-slate-50 text-slate-600 shrink-0">
              {collapsed ? "Show" : "Hide"}
              {collapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            </span>
          </button>
          <p className="text-xs text-slate-500 font-semibold mt-1 max-w-3xl">
            {collapsed ? (
              data ? `${counts.toFollowUp} to follow up in the last ${data.days} days. Press Show to open the list.` : "Press Show to open the list."
            ) : (
              <>
                People who gave their name, phone and what they want to recover, pressed Continue, then left before
                entering an email. They are not in the table below and get no automated messages, so they need a call
                or a WhatsApp from the team. Anyone who goes on to the OTP step moves to the table below.
              </>
            )}
          </p>
        </div>
        <div className={`flex items-center gap-2 flex-wrap ${collapsed ? "hidden" : ""}`}>
          <select
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
          >
            <option value={7}>Last 7 days</option>
            <option value={30}>Last 30 days</option>
            <option value={90}>Last 90 days</option>
          </select>
          <button
            onClick={load}
            disabled={loading}
            className="px-3.5 py-2 rounded-xl bg-[#111827] text-white text-xs font-black flex items-center gap-1.5 disabled:opacity-60 cursor-pointer"
          >
            {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
            Refresh
          </button>
        </div>
      </div>

      <div id="step1-leads-panel-body" className={collapsed ? "hidden" : ""}>
      {error && (
        <div className="mb-4 text-xs font-bold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
          {error}
        </div>
      )}

      {loading && !data ? (
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 py-6">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading step 1 leads…
        </div>
      ) : !data ? null : (
        <>
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-[11px] font-black px-2.5 py-1.5 rounded-full border border-amber-200 bg-amber-50 text-amber-800">
              {counts.toFollowUp} to follow up
            </span>
            <span className="text-[11px] font-black px-2.5 py-1.5 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-800">
              {counts.wentOn} went on to the OTP step
            </span>
            {counts.done > 0 && (
              <button
                onClick={() => setShowDone(!showDone)}
                className="text-[11px] font-black px-2.5 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-600 cursor-pointer"
              >
                {showDone ? "Hide" : "Show"} {counts.done} marked done
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <p className="text-xs font-semibold text-slate-500 py-2">
              {counts.saved === 0
                ? "No one has stopped after the first screen in this period yet."
                : "No one left to follow up in this period."}
            </p>
          ) : (
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="text-left font-black px-3 py-2.5">Contact</th>
                    <th className="text-left font-black px-3 py-2.5">Wants to recover</th>
                    <th className="text-left font-black px-3 py-2.5">Came from</th>
                    <th className="text-left font-black px-3 py-2.5">Last on the form</th>
                    <th className="text-left font-black px-3 py-2.5">Follow up</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((item) => (
                    <tr key={item.id} className={`border-t border-slate-100 align-top ${item.doneAt ? "opacity-60" : ""}`}>
                      <td className="px-3 py-2.5">
                        <div className="font-bold text-[#111827]">{item.name}</div>
                        <div className="text-slate-500 font-semibold">+91 {item.phone}</div>
                      </td>
                      <td className="px-3 py-2.5 font-bold text-[#111827]">{item.recoveryLabel}</td>
                      <td className="px-3 py-2.5">
                        <div className="font-bold text-slate-700">{channelLabel(item.channel)}</div>
                        {item.page && <div className="text-[10px] font-bold text-slate-400">Page: {item.page}</div>}
                      </td>
                      <td
                        className="px-3 py-2.5 text-slate-600 font-semibold whitespace-nowrap"
                        title={item.lastSeenAt ? new Date(item.lastSeenAt).toLocaleString("en-IN") : undefined}
                      >
                        {timeAgo(item.lastSeenAt)}
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <a
                            href={`tel:+91${item.phone}`}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 font-black text-slate-700 hover:bg-slate-50"
                          >
                            <Phone className="w-3 h-3" /> Call
                          </a>
                          <a
                            href={`https://wa.me/91${item.phone}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-emerald-200 font-black text-emerald-700 hover:bg-emerald-50"
                          >
                            <MessageSquare className="w-3 h-3" /> WhatsApp
                          </a>
                          <button
                            onClick={() => setDone(item, !item.doneAt)}
                            disabled={busyId === item.id}
                            title={item.doneAt && item.doneBy ? `Marked done by ${item.doneBy}` : undefined}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#111827] text-white font-black disabled:opacity-60 cursor-pointer"
                          >
                            {busyId === item.id ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : item.doneAt ? (
                              <RotateCcw className="w-3 h-3" />
                            ) : (
                              <Check className="w-3 h-3" />
                            )}
                            {item.doneAt ? "Put back" : "Done"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {items.length > 15 && (
            <button onClick={() => setShowAll(!showAll)} className="mt-3 text-xs font-black text-[#DC2626] cursor-pointer">
              {showAll ? "Show fewer" : `Show all ${items.length}`}
            </button>
          )}
        </>
      )}
      </div>
    </section>
  );
}
