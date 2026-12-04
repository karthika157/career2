import { useState } from "react";
import { CheckCircle2, Circle, Loader2, Map, RefreshCw } from "lucide-react";
import { useCareer } from "../../context/CareerContext";
import { aiApi } from "../../lib/api";

export function RoadmapView() {
  const {
    state,
    readiness,
    setRoadmap,
    toggleRoadmapMilestone,
    pushToast,
  } = useCareer();

  const [selectedMonth, setSelectedMonth] = useState<number | "all">("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegenerate = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await aiApi.roadmap(state.profile, state.profile.targetCareer);
      setRoadmap({
        ...res,
        months: res.months.map((m: any) => ({
          ...m,
          milestones: m.milestones.map((ms: any) => ({
            ...ms,
            completed: false,
          })),
        })),
      });
      pushToast(
        `Generated fresh 6-month roadmap for ${state.profile.targetCareer}.`,
        "success"
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate roadmap."
      );
    } finally {
      setLoading(false);
    }
  };

  const visibleMonths =
    selectedMonth === "all"
      ? state.roadmap.months
      : state.roadmap.months.filter((m) => m.monthNumber === selectedMonth);

  const pct =
    readiness.totalMilestones > 0
      ? Math.round(
          (readiness.completedMilestones / readiness.totalMilestones) * 100
        )
      : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-400">
            <Map className="h-3.5 w-3.5" />
            <span>6-Month Execution Plan · {state.roadmap.targetCareer}</span>
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Personalized Career Roadmap
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            {state.roadmap.summary}
          </p>
        </div>

        <button
          type="button"
          onClick={handleRegenerate}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-60 whitespace-nowrap shrink-0 dark:bg-indigo-500 dark:hover:bg-indigo-600"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4" />
          )}
          <span>{loading ? "Building Plan..." : "Regenerate 6-Month Plan"}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Progress Strip + Month Filter */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
        <div className="min-w-[220px]">
          <div className="flex items-baseline justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Overall Milestone Progress</span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
              {readiness.completedMilestones}/{readiness.totalMilestones} ({pct}%)
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-indigo-600 transition-[width] duration-300 dark:bg-indigo-500"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-950">
          <button
            type="button"
            onClick={() => setSelectedMonth("all")}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedMonth === "all"
                ? "bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-50"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            }`}
          >
            All 6 Months
          </button>
          {state.roadmap.months.map((m) => (
            <button
              key={m.monthNumber}
              type="button"
              onClick={() => setSelectedMonth(m.monthNumber)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                selectedMonth === m.monthNumber
                  ? "bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-50"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              }`}
            >
              M{m.monthNumber}
            </button>
          ))}
        </div>
      </div>

      {/* Months Grid */}
      <div className="space-y-5">
        {visibleMonths.map((month) => {
          const doneInMonth = month.milestones.filter((m) => m.completed).length;
          return (
            <section
              key={month.monthNumber}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div>
                  <div className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    Month {month.monthNumber}
                  </div>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                    {month.theme}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {month.goal}
                  </p>
                </div>
                <div className="font-mono text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                  {doneInMonth}/{month.milestones.length} done
                </div>
              </div>

              <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
                {month.milestones.map((ms) => (
                  <button
                    key={ms.id}
                    type="button"
                    onClick={() =>
                      toggleRoadmapMilestone(month.monthNumber, ms.id)
                    }
                    className="flex w-full items-start gap-3.5 py-3.5 text-left transition-colors hover:bg-slate-50/70 first:pt-1 last:pb-1 dark:hover:bg-slate-800/40"
                  >
                    <span className="mt-0.5 shrink-0">
                      {ms.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Circle className="h-5 w-5 text-slate-300 dark:text-slate-600" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono font-medium text-slate-700 tabular-nums dark:text-slate-300">
                          {ms.weekLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{ms.skillTag}</span>
                      </div>
                      <div
                        className={`mt-1 text-sm font-medium ${
                          ms.completed
                            ? "text-slate-500 line-through dark:text-slate-500"
                            : "text-slate-900 dark:text-slate-100"
                        }`}
                      >
                        {ms.title}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                        Deliverable: {ms.deliverable}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
