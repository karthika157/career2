import { useState } from "react";
import {
  Bell,
  BellRing,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { useCareer } from "../../context/CareerContext";
import { aiApi } from "../../lib/api";

const FILTERS = ["All", "Hackathon", "Competition", "Fellowship", "Registered"] as const;

export function OpportunitiesView() {
  const {
    state,
    setOpportunities,
    toggleOpportunityRegister,
    toggleOpportunityReminder,
    pushToast,
  } = useCareer();

  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRefresh = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await aiApi.opportunities(
        state.profile,
        state.profile.targetCareer
      );
      setOpportunities(
        res.opportunities.map((o: any) => ({
          ...o,
          registered: false,
          reminderSet: false,
        }))
      );
      pushToast("Curated fresh hackathons & fellowships for your skills.", "success");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch opportunities."
      );
    } finally {
      setLoading(false);
    }
  };

  const filtered = state.opportunities.filter((o) => {
    if (filter === "All") return true;
    if (filter === "Registered") return o.registered || o.reminderSet;
    return o.type.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-400">
            <Calendar className="h-3.5 w-3.5" />
            <span>Matched to {state.profile.skills.slice(0, 4).join(", ")}</span>
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Opportunities &amp; Hackathons
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Toggle Register or Set Reminder on any event to pin its deadline to
            your Dashboard and AI Career Agent nudges.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-60 whitespace-nowrap shrink-0 dark:bg-indigo-500 dark:hover:bg-indigo-600"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4" />
          )}
          <span>{loading ? "Curating..." : "Find Fresh Events"}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Filter Bar */}
      <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              filter === f
                ? "bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-50"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          No opportunities match the current filter. Try selecting All or refreshing events.
        </div>
      ) : (
        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {filtered.map((opp) => (
            <article
              key={opp.id}
              className="flex flex-col justify-between gap-5 p-6 lg:flex-row lg:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                    {opp.type}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{opp.organizer}</span>
                  <span aria-hidden="true">·</span>
                  <span>{opp.mode}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono font-medium text-slate-800 tabular-nums dark:text-slate-200">
                    Deadline {opp.deadline}
                  </span>
                </div>

                <h3 className="mt-1.5 font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                  {opp.title}
                </h3>

                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {opp.matchReason}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    <strong className="text-slate-700 dark:text-slate-300">
                      Outcome:
                    </strong>{" "}
                    {opp.prizeOrOutcome}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Skills: {opp.requiredSkills.join(" / ")}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleOpportunityReminder(opp.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    opp.reminderSet
                      ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
                      : "border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  {opp.reminderSet ? (
                    <BellRing className="h-3.5 w-3.5" />
                  ) : (
                    <Bell className="h-3.5 w-3.5" />
                  )}
                  <span>{opp.reminderSet ? "Reminder Active" : "Remind Me"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleOpportunityRegister(opp.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    opp.registered
                      ? "bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
                      : "bg-slate-900 text-white hover:bg-slate-800 dark:bg-indigo-500 dark:hover:bg-indigo-600"
                  }`}
                >
                  {opp.registered && <CheckCircle2 className="h-3.5 w-3.5" />}
                  <span>{opp.registered ? "Registered" : "Mark Registered"}</span>
                </button>

                <a
                  href={opp.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
                  aria-label={`Open ${opp.title}`}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
