import { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FileBadge,
  Loader2,
  Sparkles,
} from "lucide-react";
import { useCareer } from "../../context/CareerContext";
import { aiApi } from "../../lib/api";
import { ProgressRing } from "../ProgressRing";

export function IdentityView() {
  const { state, setIdentity, applyAtsFix, pushToast } = useCareer();
  const [loading, setLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleAnalyzeAndUpgrade = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await aiApi.identity(
        state.profile,
        state.projects,
        state.identity
      );
      setIdentity({
        resumeSummary: res.resumeSummary,
        experienceBullets: res.experienceBullets,
        projectBullets: res.projectBullets,
        linkedinHeadline: res.linkedinHeadline,
        linkedinAbout: res.linkedinAbout,
        githubBio: res.githubBio,
        atsScore: res.atsScore,
        atsFixes: res.atsFixes.map((f: any) => ({ ...f, applied: false })),
      });
      pushToast(
        `Identity analyzed · New ATS Score: ${res.atsScore}/100.`,
        "success"
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to run ATS & identity analysis."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (key: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1600);
  };

  const fullResumeText = [
    `${state.profile.name} — ${state.profile.degreeBranch} (${state.profile.year})`,
    `Target: ${state.profile.targetCareer}`,
    "",
    "SUMMARY",
    state.identity.resumeSummary,
    "",
    "SKILLS",
    state.profile.skills.join(", "),
    "",
    "EXPERIENCE",
    ...state.identity.experienceBullets.map((b) => `• ${b}`),
    "",
    "PROJECTS",
    ...state.identity.projectBullets.map((b) => `• ${b}`),
  ].join("\n");

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-400">
            <FileBadge className="h-3.5 w-3.5" />
            <span>Resume · LinkedIn · GitHub</span>
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Professional Identity
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Automatically incorporates your current skills and shipped portfolio
            projects into recruiter-ready copy with an actionable ATS audit.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAnalyzeAndUpgrade}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-60 whitespace-nowrap shrink-0 dark:bg-indigo-500 dark:hover:bg-indigo-600"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          <span>
            {loading ? "Auditing Resume..." : "Analyze & Upgrade with AI"}
          </span>
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {/* ATS Score & Actionable Fixes */}
      <section className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-6 text-center lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
          <ProgressRing
            value={state.identity.atsScore}
            size={132}
            strokeWidth={10}
            sublabel="ATS Score"
          />
          <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-slate-50">
            {state.identity.atsScore >= 85
              ? "Recruiter-Ready Resume"
              : "Strong Foundation · Fixes Available"}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Scored against {state.profile.targetCareer} internship &amp; new-grad
            ATS keyword benchmarks.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
              Prioritized ATS Fixes
            </h3>
            <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
              {state.identity.atsFixes.filter((f) => f.applied).length}/
              {state.identity.atsFixes.length} applied
            </span>
          </div>

          <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
            {state.identity.atsFixes.map((fix) => (
              <div
                key={fix.id}
                className="flex flex-col justify-between gap-4 py-3.5 first:pt-1 last:pb-1 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    {fix.applied ? (
                      <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Applied</span>
                      </span>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          fix.severity === "High"
                            ? "text-red-600 dark:text-red-400"
                            : "text-amber-600 dark:text-amber-400"
                        }`}
                      >
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{fix.severity} Impact</span>
                      </span>
                    )}
                    <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {fix.section}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">
                    {fix.issue}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Suggested fix: {fix.suggestedFix}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={fix.applied}
                  onClick={() => applyAtsFix(fix.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    fix.applied
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                      : "bg-slate-900 text-white hover:bg-slate-800 dark:bg-indigo-500 dark:hover:bg-indigo-600"
                  }`}
                >
                  {fix.applied ? "Applied" : "Apply Fix"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editable Resume + Social Copy */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
              Resume Draft
            </h3>
            <button
              type="button"
              onClick={() => handleCopy("resume", fullResumeText)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {copiedKey === "resume" ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied Full Resume</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Plain Text</span>
                </>
              )}
            </button>
          </div>

          <div className="mt-4 space-y-5">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                Professional Summary
              </label>
              <textarea
                rows={3}
                value={state.identity.resumeSummary}
                onChange={(e) =>
                  setIdentity({
                    ...state.identity,
                    resumeSummary: e.target.value,
                  })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Experience Impact Bullets
              </div>
              <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {state.identity.experienceBullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Project Highlights
              </div>
              <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {state.identity.projectBullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-50">
                LinkedIn Headline &amp; About
              </h3>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    "linkedin",
                    `${state.identity.linkedinHeadline}\n\n${state.identity.linkedinAbout}`
                  )
                }
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
              >
                {copiedKey === "linkedin" ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedKey === "linkedin" ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="mt-3 space-y-3">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Headline
                </div>
                <textarea
                  rows={2}
                  value={state.identity.linkedinHeadline}
                  onChange={(e) =>
                    setIdentity({
                      ...state.identity,
                      linkedinHeadline: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  About Section
                </div>
                <textarea
                  rows={6}
                  value={state.identity.linkedinAbout}
                  onChange={(e) =>
                    setIdentity({
                      ...state.identity,
                      linkedinAbout: e.target.value,
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm leading-relaxed text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-50">
                GitHub Bio
              </h3>
              <button
                type="button"
                onClick={() => handleCopy("github", state.identity.githubBio)}
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
              >
                {copiedKey === "github" ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copiedKey === "github" ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <textarea
              rows={3}
              value={state.identity.githubBio}
              onChange={(e) =>
                setIdentity({ ...state.identity, githubBio: e.target.value })
              }
              className="mt-2.5 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
