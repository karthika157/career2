import { useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Compass,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { useCareer } from "../../context/CareerContext";
import { aiApi } from "../../lib/api";
import type { ModuleId } from "../../types/career";
import { ProgressRing } from "../ProgressRing";

function daysUntil(isoDate: string): number {
  const target = new Date(`${isoDate}T23:59:59`);
  const now = new Date("2026-12-03T12:00:00");
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function DashboardView() {
  const {
    state,
    readiness,
    setActiveModule,
    setShowOnboarding,
    addAgentMessage,
    pushToast,
  } = useCareer();
  const [refreshingTop3, setRefreshingTop3] = useState(false);

  const upcomingDeadlines = useMemo(() => {
    const oppItems = state.opportunities
      .filter((o) => o.registered || o.reminderSet)
      .map((o) => ({
        id: o.id,
        title: o.title,
        subtitle: `${o.type} · ${o.organizer}`,
        date: o.deadline,
        days: daysUntil(o.deadline),
        module: "opportunities" as ModuleId,
        statusText: o.registered ? "Registered" : "Reminder set",
      }));

    const jobItems = state.jobs
      .filter((j) => j.status !== "Offer")
      .slice(0, 4)
      .map((j) => ({
        id: j.id,
        title: `${j.company} — ${j.role}`,
        subtitle: `Application · ${j.status}`,
        date: j.deadline,
        days: daysUntil(j.deadline),
        module: "jobs" as ModuleId,
        statusText: `${j.fitScore}% fit`,
      }));

    return [...oppItems, ...jobItems]
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 5);
  }, [state.opportunities, state.jobs]);

  const handleRefreshWeeklyPlan = async () => {
    setRefreshingTop3(true);
    try {
      const res = await aiApi.agent(
        "Give me my sharpest Top 3 priorities for this week based on deadlines, skill gaps, and job pipeline.",
        "weekly_brief",
        state
      );
      addAgentMessage({
        id: `agent-${Date.now()}`,
        role: "agent",
        content: res.reply,
        timestamp: new Date().toISOString(),
        weeklyTopThree: res.weeklyTopThree,
        nudges: res.nudges,
        proposedActions: res.proposedActions,
      });
      pushToast("Weekly priorities refreshed by CareerOS Agent.", "success");
    } catch (err) {
      pushToast(
        err instanceof Error ? err.message : "Could not refresh priorities.",
        "error"
      );
    } finally {
      setRefreshingTop3(false);
    }
  };

  const moduleCards: {
    id: ModuleId;
    title: string;
    metric: string;
    detail: string;
  }[] = [
    {
      id: "discover",
      title: "01. Discover",
      metric: `${state.careerPaths[0]?.matchScore ?? 0}% top match`,
      detail: `${state.careerPaths.length} career paths ranked · Target: ${state.profile.targetCareer}`,
    },
    {
      id: "roadmap",
      title: "02. Roadmap",
      metric: `${readiness.completedMilestones}/${readiness.totalMilestones} milestones`,
      detail: `${state.roadmap.months.length}-month execution plan for ${state.roadmap.targetCareer}`,
    },
    {
      id: "learn",
      title: "03. Learn & Upskill",
      metric: `${readiness.completedResources}/${readiness.totalResources} resources`,
      detail: `${state.learn.skillGaps.length} skill gaps mapped to free courses & weekly study hours`,
    },
    {
      id: "projects",
      title: "04. Build & Showcase",
      metric: `${readiness.shippedProjects}/${state.projects.length} shipped`,
      detail: "Tiered portfolio builds from Beginner to Advanced with READMEs",
    },
    {
      id: "opportunities",
      title: "05. Opportunities",
      metric: `${state.opportunities.filter((o) => o.registered).length} registered`,
      detail: `${state.opportunities.filter((o) => o.reminderSet).length} deadline reminders active across hackathons & fellowships`,
    },
    {
      id: "identity",
      title: "06. Professional Identity",
      metric: `${state.identity.atsScore}/100 ATS`,
      detail: `${state.identity.atsFixes.filter((f) => !f.applied).length} open fixes across Resume, LinkedIn & GitHub`,
    },
    {
      id: "jobs",
      title: "07. Internships & Jobs",
      metric: `${state.jobs.filter((j) => j.status !== "Saved").length}/${state.jobs.length} active`,
      detail: `${state.jobs.filter((j) => j.status === "Interview").length} interviews · Avg fit ${Math.round(
        state.jobs.reduce((acc, j) => acc + j.fitScore, 0) /
          Math.max(1, state.jobs.length)
      )}%`,
    },
    {
      id: "agent",
      title: "08. AI Career Agent",
      metric: `${state.agentMessages.length} briefs`,
      detail: "Reads all 8 modules to nudge deadlines and update your roadmap",
    },
  ];

  const breakdownRows = [
    { label: "Profile & Target Clarity", score: readiness.profileScore, max: 15 },
    { label: "Roadmap Execution", score: readiness.roadmapScore, max: 25 },
    { label: "Skill-Gap Coverage", score: readiness.skillsScore, max: 20 },
    { label: "Portfolio Proof", score: readiness.projectsScore, max: 20 },
    { label: "Identity & ATS", score: readiness.identityScore, max: 10 },
    { label: "Market Momentum", score: readiness.marketScore, max: 10 },
  ];

  return (
    <div className="space-y-8">
      {/* Primary Readiness & Weekly Focus Row */}
      <section className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <ProgressRing
              value={readiness.total}
              size={124}
              strokeWidth={10}
              sublabel="Readiness"
            />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                Career Readiness Score
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                {state.profile.targetCareer}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                {state.profile.degreeBranch} · {state.profile.year}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="tabular-nums">
                  {state.profile.skills.length} verified skills
                </span>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => setShowOnboarding(true)}
                  className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Edit student profile
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-slate-200 pt-5 sm:grid-cols-3 dark:border-slate-800">
            {breakdownRows.map((row) => (
              <div key={row.label}>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {row.label}
                </div>
                <div className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {row.score}/{row.max}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                  This Week&apos;s Top 3 Actions
                </h2>
                <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                  Synthesized across your roadmap, upcoming deadlines, and open skill gaps.
                </p>
              </div>
              <button
                type="button"
                onClick={handleRefreshWeeklyPlan}
                disabled={refreshingTop3}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {refreshingTop3 ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <RefreshCw className="h-3.5 w-3.5" />
                )}
                <span>Refresh with AI</span>
              </button>
            </div>

            <ol className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
              {state.weeklyTopThree.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-indigo-50 font-mono text-xs font-semibold text-indigo-700 tabular-nums dark:bg-indigo-950/60 dark:text-indigo-300">
                    {idx + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <div className="min-w-0 flex-1 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-medium text-slate-700 dark:text-slate-300">
                Active Career Question:
              </span>{" "}
              <span className="line-clamp-1">{state.profile.careerConfusion}</span>
            </div>
            <button
              type="button"
              onClick={() => setActiveModule("agent")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-700 whitespace-nowrap shrink-0 dark:bg-indigo-500 dark:hover:bg-indigo-600"
            >
              <span>Open Career Agent</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Upcoming Deadlines + Active Skills Strip */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-slate-500 dark:text-slate-400" />
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-50">
                Upcoming Deadlines
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setActiveModule("opportunities")}
              className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Manage reminders
            </button>
          </div>

          {upcomingDeadlines.length === 0 ? (
            <div className="mt-4 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
              No active deadlines pinned yet. Register for an opportunity or save an internship to track dates here.
            </div>
          ) : (
            <div className="mt-4 divide-y divide-slate-200 dark:divide-slate-800">
              {upcomingDeadlines.map((d) => {
                const urgent = d.days <= 14;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setActiveModule(d.module)}
                    className="flex w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                        {d.title}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {d.subtitle} · {d.statusText}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="font-mono text-xs font-medium text-slate-900 tabular-nums dark:text-slate-100">
                        {d.date}
                      </div>
                      <div
                        className={`mt-0.5 font-mono text-xs tabular-nums ${
                          urgent
                            ? "font-semibold text-amber-600 dark:text-amber-400"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {d.days > 0 ? `${d.days}d left` : "Due today"}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-50">
                  Connected Skill Inventory
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModule("learn")}
                className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Close gaps
              </button>
            </div>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Completing a course in Learn &amp; Upskill adds that skill here and
              automatically recalculates your internship fit scores.
            </p>

            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 text-sm text-slate-800 dark:text-slate-200">
              {state.profile.skills.map((skill, idx) => (
                <span key={skill} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{skill}</span>
                  {idx < state.profile.skills.length - 1 && (
                    <span className="ml-1.5 text-slate-300 dark:text-slate-700" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            Next priority skill gaps:{" "}
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {state.learn.skillGaps
                .filter((g) => !state.profile.skills.includes(g.skill))
                .slice(0, 3)
                .map((g) => g.skill)
                .join(" · ") || "All mapped gaps covered"}
            </span>
          </div>
        </div>
      </section>

      {/* 8-Module Connected Ecosystem */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
              CareerOS Modules
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              One connected workspace — actions in any module update your readiness and matches.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {moduleCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveModule(card.id)}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {card.title}
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400" />
                </div>
                <div className="mt-2 font-mono text-base font-semibold text-indigo-600 tabular-nums dark:text-indigo-400">
                  {card.metric}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {card.detail}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
