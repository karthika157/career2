import { useState } from "react";
import {
  Briefcase,
  Check,
  Copy,
  Loader2,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { useCareer } from "../../context/CareerContext";
import { aiApi } from "../../lib/api";
import type { ApplicationStatus, JobMatchItem } from "../../types/career";

const TRACKER_TABS: ("All" | ApplicationStatus)[] = [
  "All",
  "Saved",
  "Applied",
  "Interview",
  "Offer",
];

const APP_STATUSES: ApplicationStatus[] = [
  "Saved",
  "Applied",
  "Interview",
  "Offer",
];

export function JobsView() {
  const {
    state,
    setJobs,
    updateJobStatus,
    updateJobTailoring,
    pushToast,
  } = useCareer();

  const [tab, setTab] = useState<"All" | ApplicationStatus>("All");
  const [selectedId, setSelectedId] = useState<string>(
    state.jobs[0]?.id ?? ""
  );
  const [loadingJobs, setLoadingJobs] = useState(false);
  const [tailoringId, setTailoringId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const filtered =
    tab === "All" ? state.jobs : state.jobs.filter((j) => j.status === tab);

  const selectedJob: JobMatchItem | undefined =
    filtered.find((j) => j.id === selectedId) ?? filtered[0] ?? state.jobs[0];

  const handleRefreshRoles = async () => {
    setLoadingJobs(true);
    setError("");
    try {
      const res = await aiApi.jobs(
        state.profile,
        state.profile.targetCareer,
        state.projects
      );
      const formatted: JobMatchItem[] = res.jobs.map((j: any) => ({
        ...j,
        status: "Saved",
        notes: "",
      }));
      setJobs(formatted);
      setSelectedId(formatted[0]?.id ?? "");
      pushToast(
        "Refreshed matched internships & roles against your latest profile.",
        "success"
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to refresh job matches."
      );
    } finally {
      setLoadingJobs(false);
    }
  };

  const handleRetailor = async (job: JobMatchItem) => {
    setTailoringId(job.id);
    setError("");
    try {
      const res = await aiApi.jobTailor(state.profile, state.projects, job);
      updateJobTailoring(job.id, {
        fitScore: res.fitScore,
        whyImAFit: res.whyImAFit,
        coverLetter: res.coverLetter,
        matchedSkills: res.matchedSkills,
        missingSkills: res.missingSkills,
      });
      pushToast(
        `Tailored cover letter & fit note for ${job.company}.`,
        "success"
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to tailor cover letter."
      );
    } finally {
      setTailoringId(null);
    }
  };

  const handleCopyCover = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-400">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Matched Roles &amp; Application Tracker</span>
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Internships &amp; Jobs
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Fit scores dynamically recalibrate whenever you gain a new skill in
            Learn &amp; Upskill or ship a portfolio project.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefreshRoles}
          disabled={loadingJobs}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-60 whitespace-nowrap shrink-0 dark:bg-indigo-500 dark:hover:bg-indigo-600"
        >
          {loadingJobs ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4" />
          )}
          <span>{loadingJobs ? "Matching..." : "Find Fresh Roles"}</span>
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Pipeline Status Filter Tabs */}
      <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
        {TRACKER_TABS.map((t) => {
          const count =
            t === "All"
              ? state.jobs.length
              : state.jobs.filter((j) => j.status === t).length;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                tab === t
                  ? "bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-50"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
              }`}
            >
              {t} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left List */}
        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white lg:col-span-5 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No applications in the {tab} stage yet.
            </div>
          ) : (
            filtered.map((job) => {
              const active = selectedJob?.id === job.id;
              return (
                <button
                  key={job.id}
                  type="button"
                  onClick={() => setSelectedId(job.id)}
                  className={`flex w-full items-start justify-between gap-3 p-4 text-left transition-colors ${
                    active
                      ? "bg-indigo-50/70 dark:bg-indigo-950/40"
                      : "hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {job.company}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{job.status}</span>
                    </div>
                    <div className="mt-1 truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
                      {job.role}
                    </div>
                    <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {job.location} · Due{" "}
                      <span className="font-mono tabular-nums">{job.deadline}</span>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-mono text-base font-bold text-indigo-600 tabular-nums dark:text-indigo-400">
                      {job.fitScore}%
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Fit
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detail & Tailoring Workspace */}
        {selectedJob && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <div className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  {selectedJob.company} · {selectedJob.type} ·{" "}
                  <span className="font-mono tabular-nums">
                    {selectedJob.compensation}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                  {selectedJob.role}
                </h3>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {selectedJob.location} · Deadline{" "}
                  <span className="font-mono tabular-nums">
                    {selectedJob.deadline}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <label className="text-xs text-slate-500 dark:text-slate-400">
                  Stage
                </label>
                <select
                  value={selectedJob.status}
                  onChange={(e) =>
                    updateJobStatus(
                      selectedJob.id,
                      e.target.value as ApplicationStatus
                    )
                  }
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {APP_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 grid gap-4 border-b border-slate-200 pb-4 text-xs sm:grid-cols-2 dark:border-slate-800">
              <div>
                <div className="font-medium text-emerald-700 dark:text-emerald-400">
                  Matched Skills ({selectedJob.matchedSkills.length})
                </div>
                <div className="mt-1 text-slate-700 dark:text-slate-300">
                  {selectedJob.matchedSkills.join(" · ") || "None yet"}
                </div>
              </div>
              <div>
                <div className="font-medium text-amber-700 dark:text-amber-400">
                  Missing Skills ({selectedJob.missingSkills.length})
                </div>
                <div className="mt-1 text-slate-700 dark:text-slate-300">
                  {selectedJob.missingSkills.join(" · ") || "Full skill coverage"}
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-5">
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Why I&apos;m a Fit
                  </h4>
                  <button
                    type="button"
                    onClick={() => handleRetailor(selectedJob)}
                    disabled={tailoringId === selectedJob.id}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:underline disabled:opacity-60 dark:text-indigo-400"
                  >
                    {tailoringId === selectedJob.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {tailoringId === selectedJob.id
                        ? "Tailoring..."
                        : "Re-Tailor Pitch & Letter"}
                    </span>
                  </button>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {selectedJob.whyImAFit}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Tailored Cover Letter
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyCover(selectedJob.id, selectedJob.coverLetter)
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    {copiedId === selectedJob.id ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Letter</span>
                      </>
                    )}
                  </button>
                </div>
                <textarea
                  rows={8}
                  value={selectedJob.coverLetter}
                  onChange={(e) =>
                    updateJobTailoring(selectedJob.id, {
                      coverLetter: e.target.value,
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 focus:border-indigo-600 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Application Notes
                </h4>
                <input
                  type="text"
                  value={selectedJob.notes ?? ""}
                  onChange={(e) =>
                    updateJobTailoring(selectedJob.id, { notes: e.target.value })
                  }
                  placeholder="Add recruiter contact, referral status, or interview date..."
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
