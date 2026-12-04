import { useState } from "react";
import { Check, Compass, Loader2, Sparkles } from "lucide-react";
import { useCareer } from "../../context/CareerContext";
import { aiApi } from "../../lib/api";

const QUIZ_FIELDS = [
  {
    key: "workStyle" as const,
    label: "1. What kind of daily work energizes you?",
    options: [
      "Shipping end-to-end user-facing tools rapidly",
      "Designing scalable backend APIs & distributed systems",
      "Running experiments, benchmarks, and model evaluations",
      "Defining product strategy, user research, and roadmaps",
    ],
  },
  {
    key: "problemPreference" as const,
    label: "2. Which problem excites you most?",
    options: [
      "Turning messy LLM capabilities into reliable UX",
      "Optimizing database latency and system throughput",
      "Improving model accuracy, retrieval, and reasoning",
      "Solving ambiguous user pain points from zero to one",
    ],
  },
  {
    key: "environment" as const,
    label: "3. Ideal team environment after graduation?",
    options: [
      "High-ownership product team or fast-growing startup",
      "Structured big-tech engineering organization",
      "Applied AI research lab or university group",
      "Founding a venture with 1–2 technical co-builders",
    ],
  },
  {
    key: "technicalDepth" as const,
    label: "4. Preferred technical balance?",
    options: [
      "Full-stack TypeScript paired with Python AI services",
      "Systems programming, infrastructure, and cloud",
      "Deep Python, PyTorch, and data pipelines",
      "Frontend craft, interaction design, and prototyping",
    ],
  },
];

export function DiscoverView() {
  const {
    state,
    updateQuizAnswers,
    setCareerPaths,
    selectTargetCareer,
    setRoadmap,
    setLearnData,
    setActiveModule,
    pushToast,
  } = useCareer();

  const [loading, setLoading] = useState(false);
  const [syncingCareer, setSyncingCareer] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleDiscover = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await aiApi.discover(state.profile, state.quizAnswers);
      setCareerPaths(res.paths);
      pushToast("Career matches updated from your profile & quiz.", "success");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate career matches."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChooseCareerAndSync = async (title: string) => {
    selectTargetCareer(title);
    setSyncingCareer(title);
    setError("");
    try {
      const [roadmapRes, learnRes] = await Promise.all([
        aiApi.roadmap(state.profile, title),
        aiApi.learn(state.profile, title),
      ]);
      setRoadmap({
        ...roadmapRes,
        months: roadmapRes.months.map((m: any) => ({
          ...m,
          milestones: m.milestones.map((ms: any) => ({
            ...ms,
            completed: false,
          })),
        })),
      });
      setLearnData({
        skillGaps: learnRes.skillGaps.map((g: any) => ({
          ...g,
          resources: g.resources.map((r: any) => ({ ...r, completed: false })),
        })),
        weeklyStudyPlan: learnRes.weeklyStudyPlan,
      });
      pushToast(
        `Synced 6-month Roadmap and Skill-Gap Plan for ${title}.`,
        "success"
      );
    } catch (err) {
      pushToast(
        err instanceof Error
          ? err.message
          : "Selected target career, but failed to sync roadmap.",
        "error"
      );
    } finally {
      setSyncingCareer(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Discover Best-Fit Careers
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Answer four quick preference prompts alongside your profile ({state.profile.degreeBranch},{" "}
            {state.profile.year}) to surface realistic roles, match scores, and salary outlooks.
          </p>
        </div>
        <button
          type="button"
          onClick={handleDiscover}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-60 whitespace-nowrap shrink-0 dark:bg-indigo-500 dark:hover:bg-indigo-600"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Compass className="h-4 w-4" />
          )}
          <span>{loading ? "Analyzing Fit..." : "Run Career Match"}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Quiz Section */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-6 md:grid-cols-2">
          {QUIZ_FIELDS.map((field) => (
            <div key={field.key}>
              <label className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
                {field.label}
              </label>
              <div className="mt-2.5 space-y-2">
                {field.options.map((opt) => {
                  const selected = state.quizAnswers[field.key] === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        updateQuizAnswers({
                          ...state.quizAnswers,
                          [field.key]: opt,
                        })
                      }
                      className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${
                        selected
                          ? "border-indigo-600 bg-indigo-50/70 font-medium text-indigo-950 dark:border-indigo-400 dark:bg-indigo-950/50 dark:text-indigo-100"
                          : "border-slate-200 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:text-slate-300 dark:hover:border-slate-700"
                      }`}
                    >
                      <span>{opt}</span>
                      {selected && (
                        <Check className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Career Paths */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
            Ranked Career Recommendations
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Active target:{" "}
            <strong className="text-slate-900 dark:text-slate-100">
              {state.profile.targetCareer}
            </strong>
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {state.careerPaths.map((path) => {
            const isTarget =
              state.profile.targetCareer.toLowerCase() ===
              path.title.toLowerCase();
            const isSyncing = syncingCareer === path.title;
            return (
              <article
                key={path.id}
                className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                  isTarget
                    ? "border-indigo-600 bg-white dark:border-indigo-400 dark:bg-slate-900"
                    : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {isTarget ? "Selected Target Path" : "Recommended Path"}
                      </div>
                      <h4 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                        {path.title}
                      </h4>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-xl font-bold text-indigo-600 tabular-nums dark:text-indigo-400">
                        {path.matchScore}%
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        Match
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {path.reasoning}
                  </p>

                  <dl className="mt-4 grid gap-3 border-t border-slate-200 pt-4 text-xs sm:grid-cols-2 dark:border-slate-800">
                    <div>
                      <dt className="text-slate-500 dark:text-slate-400">
                        Compensation Outlook
                      </dt>
                      <dd className="mt-0.5 font-mono font-medium text-slate-900 tabular-nums dark:text-slate-100">
                        {path.salaryRange}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500 dark:text-slate-400">
                        Market Demand
                      </dt>
                      <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                        {path.demandOutlook}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      Core Skills:
                    </span>{" "}
                    {path.keySkills.join(" · ")}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => selectTargetCareer(path.title)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isTarget
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                        : "border border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    }`}
                  >
                    {isTarget ? "Active Target Career" : "Set as Target Career"}
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isSyncing}
                      onClick={() => handleChooseCareerAndSync(path.title)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 disabled:opacity-60 whitespace-nowrap shrink-0 dark:bg-indigo-500 dark:hover:bg-indigo-600"
                    >
                      {isSyncing ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {isSyncing ? "Syncing..." : "Choose & Sync Roadmap"}
                      </span>
                    </button>
                    {isTarget && (
                      <button
                        type="button"
                        onClick={() => setActiveModule("roadmap")}
                        className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                      >
                        View Roadmap
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
