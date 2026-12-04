import { useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Circle,
  ExternalLink,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { useCareer } from "../../context/CareerContext";
import { aiApi } from "../../lib/api";

export function LearnView() {
  const { state, setLearnData, toggleResourceComplete, pushToast } =
    useCareer();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRefresh = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await aiApi.learn(state.profile, state.profile.targetCareer);
      setLearnData({
        skillGaps: res.skillGaps.map((g: any) => ({
          ...g,
          resources: g.resources.map((r: any) => ({ ...r, completed: false })),
        })),
        weeklyStudyPlan: res.weeklyStudyPlan,
      });
      pushToast("Skill-gap curriculum refreshed for your profile.", "success");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to analyze skill gaps."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-400">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Target Role · {state.profile.targetCareer}</span>
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Learn &amp; Upskill
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Completing any free resource automatically adds that skill to your
            Student Profile and recalculates your internship fit scores.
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
          <span>{loading ? "Analyzing Gaps..." : "Re-Analyze Skill Gaps"}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Skill Gaps & Free Resources */}
      <section className="space-y-4">
        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
          Identified Skill Gaps &amp; Free Resources
        </h3>

        <div className="grid gap-5 lg:grid-cols-2">
          {state.learn.skillGaps.map((gap) => {
            const hasSkill = state.profile.skills.some(
              (s) => s.toLowerCase() === gap.skill.toLowerCase()
            );
            const isCritical = gap.priority.toLowerCase() === "critical";

            return (
              <article
                key={gap.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs">
                        {isCritical ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-red-600 dark:text-red-400">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            <span>{gap.priority} Priority</span>
                          </span>
                        ) : (
                          <span className="font-medium text-amber-600 dark:text-amber-400">
                            {gap.priority} Priority
                          </span>
                        )}
                        <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {hasSkill ? "Added to profile" : "Gap open"}
                        </span>
                      </div>
                      <h4 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                        {gap.skill}
                      </h4>
                    </div>
                  </div>

                  <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    Current: <strong className="text-slate-700 dark:text-slate-300">{gap.currentLevel}</strong>{" "}
                    <span aria-hidden="true">→</span> Target:{" "}
                    <strong className="text-slate-700 dark:text-slate-300">{gap.targetLevel}</strong>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {gap.reason}
                  </p>

                  <div className="mt-4 divide-y divide-slate-200 border-t border-slate-200 pt-3 dark:divide-slate-800 dark:border-slate-800">
                    {gap.resources.map((res) => (
                      <div
                        key={res.id}
                        className="flex items-start justify-between gap-3 py-3 first:pt-1 last:pb-0"
                      >
                        <button
                          type="button"
                          onClick={() => toggleResourceComplete(gap.id, res.id)}
                          className="flex min-w-0 flex-1 items-start gap-2.5 text-left"
                        >
                          <span className="mt-0.5 shrink-0">
                            {res.completed ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <div
                              className={`text-sm font-medium ${
                                res.completed
                                  ? "text-slate-500 line-through dark:text-slate-500"
                                  : "text-slate-900 dark:text-slate-100"
                              }`}
                            >
                              {res.title}
                            </div>
                            <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                              {res.provider} · {res.format} ·{" "}
                              <span className="font-mono tabular-nums">
                                {res.duration}
                              </span>
                            </div>
                          </div>
                        </button>

                        <a
                          href={res.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          <span>Open</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Weekly Study Plan */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
          Weekly College Study Plan
        </h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Designed to fit around classes and lab hours without burnout.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-2.5 pr-4 font-medium">Day</th>
                <th className="py-2.5 pr-4 font-medium">Focus</th>
                <th className="py-2.5 pr-4 font-medium">Task</th>
                <th className="py-2.5 text-right font-medium">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {state.learn.weeklyStudyPlan.map((row) => (
                <tr key={row.day} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                  <td className="py-3 pr-4 font-medium text-slate-900 whitespace-nowrap dark:text-slate-100">
                    {row.day}
                  </td>
                  <td className="py-3 pr-4 font-medium text-indigo-600 whitespace-nowrap dark:text-indigo-400">
                    {row.focus}
                  </td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                    {row.task}
                  </td>
                  <td className="py-3 text-right font-mono text-xs text-slate-700 whitespace-nowrap tabular-nums dark:text-slate-300">
                    {row.hours}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
