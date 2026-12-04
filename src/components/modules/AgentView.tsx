import React, { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  CalendarClock,
  CheckCircle2,
  Loader2,
  Send,
  Zap,
} from "lucide-react";
import { useCareer } from "../../context/CareerContext";
import { aiApi } from "../../lib/api";

const QUICK_PROMPTS = [
  {
    label: "What should I do this week?",
    mode: "weekly_brief",
    prompt:
      "What should I do this week? Read my deadlines, roadmap progress, open skill gaps, and interview pipeline.",
  },
  {
    label: "Auto-update my roadmap",
    mode: "roadmap_update",
    prompt:
      "Inspect my completed milestones, current skills, and upcoming December deadlines, and propose concrete roadmap updates I can apply right now.",
  },
  {
    label: "Audit deadlines & skill gaps",
    mode: "gap_audit",
    prompt:
      "Which deadlines or missing skills are my biggest risk right now, and what actions should I trigger across CareerOS?",
  },
];

export function AgentView() {
  const { state, readiness, addAgentMessage, executeAgentAction } =
    useCareer();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sendPrompt = async (messageText: string, mode = "custom") => {
    const trimmed = messageText.trim();
    if (!trimmed || loading) return;

    setError("");
    addAgentMessage({
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toISOString(),
    });
    if (mode === "custom") setInput("");

    setLoading(true);
    try {
      const res = await aiApi.agent(trimmed, mode, state);
      addAgentMessage({
        id: `agent-${Date.now()}`,
        role: "agent",
        content: res.reply,
        timestamp: new Date().toISOString(),
        weeklyTopThree: res.weeklyTopThree,
        nudges: res.nudges,
        proposedActions: res.proposedActions?.map((a: any) => ({
          ...a,
          executed: false,
        })),
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Career Agent could not complete that request."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendPrompt(input, "custom");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-400">
            <Bot className="h-3.5 w-3.5" />
            <span>Cross-Module Intelligence · Connected to all 8 modules</span>
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            AI Career Agent
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Reads your full profile ({state.profile.name}),{" "}
            <span className="font-mono tabular-nums">{readiness.total}%</span>{" "}
            readiness, roadmap milestones, ATS score, and deadlines to suggest
            and execute next actions.
          </p>
        </div>
      </div>

      {/* Live Context Summary Bar */}
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-4 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Target Path
          </div>
          <div className="mt-0.5 truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
            {state.profile.targetCareer}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Roadmap Done
          </div>
          <div className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            {readiness.completedMilestones}/{readiness.totalMilestones} milestones
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            ATS Identity Score
          </div>
          <div className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            {state.identity.atsScore}/100
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Active Pipeline
          </div>
          <div className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
            {state.jobs.filter((j) => j.status !== "Saved").length} apps ·{" "}
            {state.opportunities.filter((o) => o.reminderSet).length} deadlines
          </div>
        </div>
      </div>

      {/* Quick Action Triggers */}
      <div className="flex flex-wrap items-center gap-2">
        {QUICK_PROMPTS.map((qp) => (
          <button
            key={qp.mode}
            type="button"
            disabled={loading}
            onClick={() => sendPrompt(qp.prompt, qp.mode)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-indigo-500 hover:text-indigo-700 disabled:opacity-60 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-400 dark:hover:text-indigo-300"
          >
            <Zap className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>{qp.label}</span>
          </button>
        ))}
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Agent Conversation & Executable Actions */}
      <div className="space-y-4">
        {state.agentMessages.map((msg) => {
          if (msg.role === "user") {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-2xl rounded-xl bg-indigo-600 px-4 py-3 text-sm text-white dark:bg-indigo-500">
                  {msg.content}
                </div>
              </div>
            );
          }

          return (
            <article
              key={msg.id}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                {msg.content}
              </p>

              {msg.nudges && msg.nudges.length > 0 && (
                <div className="mt-5 grid gap-3 border-t border-slate-200 pt-4 md:grid-cols-3 dark:border-slate-800">
                  {msg.nudges.map((nudge, i) => (
                    <div
                      key={i}
                      className="rounded-lg bg-slate-50 p-3.5 dark:bg-slate-950"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {nudge.kind === "deadline" ? (
                          <CalendarClock className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                        ) : (
                          <AlertTriangle className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                        )}
                        <span>{nudge.title}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {nudge.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {msg.proposedActions && msg.proposedActions.length > 0 && (
                <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Executable Ecosystem Actions
                  </div>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {msg.proposedActions.map((act) => (
                      <button
                        key={act.id}
                        type="button"
                        disabled={act.executed}
                        onClick={() => executeAgentAction(msg.id, act)}
                        className={`flex flex-col justify-between rounded-lg border p-3.5 text-left transition-colors ${
                          act.executed
                            ? "border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/50 dark:bg-emerald-950/30"
                            : "border-slate-200 bg-white hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-indigo-400"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
                            <span>{act.label}</span>
                            {act.executed ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                            )}
                          </div>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {act.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}

        {loading && (
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            <Loader2 className="h-4 w-4 animate-spin text-indigo-600 dark:text-indigo-400" />
            <span>
              Reading your 8 CareerOS modules and synthesizing next actions...
            </span>
          </div>
        )}
      </div>

      {/* Prompt Composer */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask CareerOS Agent anything (e.g., 'Should I focus on TreeHacks or Scale AI prep this week?')..."
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-50 whitespace-nowrap shrink-0 dark:bg-indigo-500 dark:hover:bg-indigo-600"
        >
          <Send className="h-4 w-4" />
          <span>Ask Agent</span>
        </button>
      </form>
    </div>
  );
}
