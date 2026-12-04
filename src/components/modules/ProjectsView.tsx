import { useState } from "react";
import {
  Check,
  CheckCircle2,
  Circle,
  Copy,
  FileText,
  FolderGit2,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { useCareer } from "../../context/CareerContext";
import { aiApi } from "../../lib/api";
import type { PortfolioProject, ProjectStatus } from "../../types/career";

const STATUSES: ProjectStatus[] = ["Planned", "In Progress", "Shipped"];

export function ProjectsView() {
  const {
    state,
    setProjects,
    toggleProjectStep,
    updateProjectStatus,
    updateProjectReadme,
    pushToast,
  } = useCareer();

  const [loadingProjects, setLoadingProjects] = useState(false);
  const [generatingReadmeId, setGeneratingReadmeId] = useState<string | null>(
    null
  );
  const [expandedReadmeId, setExpandedReadmeId] = useState<string | null>(
    state.projects[0]?.id ?? null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleRegenerateProjects = async () => {
    setLoadingProjects(true);
    setError("");
    try {
      const res = await aiApi.projects(
        state.profile,
        state.profile.targetCareer
      );
      const formatted: PortfolioProject[] = res.projects.map((p: any) => ({
        id: p.id,
        title: p.title,
        level: p.level,
        tagline: p.tagline,
        scope: p.scope,
        techStack: p.techStack,
        steps: p.steps.map((text: string, idx: number) => ({
          id: `${p.id}-s${idx}`,
          text,
          done: false,
        })),
        status: "Planned",
        generatedReadme: "",
        pitch: "",
      }));
      setProjects(formatted);
      pushToast("Generated 3 new portfolio builds (Beginner to Advanced).", "success");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate projects."
      );
    } finally {
      setLoadingProjects(false);
    }
  };

  const handleGenerateReadme = async (project: PortfolioProject) => {
    setGeneratingReadmeId(project.id);
    setError("");
    try {
      const res = await aiApi.projectReadme(state.profile, project);
      updateProjectReadme(project.id, res.readme, res.pitch);
      setExpandedReadmeId(project.id);
      pushToast(`Generated README & pitch for ${project.title}.`, "success");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to generate README."
      );
    } finally {
      setGeneratingReadmeId(null);
    }
  };

  const handleCopy = async (id: string, content: string) => {
    await navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-400">
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>Build &amp; Showcase · {state.profile.targetCareer}</span>
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Portfolio Projects
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Three progressively deeper builds designed to prove real engineering
            ability to hiring managers. Marking a project Shipped boosts your Readiness &amp; Job Fit scores.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRegenerateProjects}
          disabled={loadingProjects}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-60 whitespace-nowrap shrink-0 dark:bg-indigo-500 dark:hover:bg-indigo-600"
        >
          {loadingProjects ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4" />
          )}
          <span>
            {loadingProjects ? "Designing Builds..." : "Suggest 3 New Builds"}
          </span>
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </div>
      )}

      <div className="space-y-6">
        {state.projects.map((project) => {
          const doneCount = project.steps.filter((s) => s.done).length;
          const isGenerating = generatingReadmeId === project.id;
          const showReadme = expandedReadmeId === project.id && project.generatedReadme;

          return (
            <article
              key={project.id}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {project.level} Tier ·{" "}
                    <span className="font-mono tabular-nums">
                      {doneCount}/{project.steps.length} steps
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                    {project.tagline}
                  </p>
                </div>

                {/* Interactive Status Segmented Control */}
                <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-950">
                  {STATUSES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => updateProjectStatus(project.id, st)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        project.status === st
                          ? "bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-50"
                          : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-6 border-t border-slate-200 pt-4 lg:grid-cols-12 dark:border-slate-800">
                <div className="space-y-3 lg:col-span-5">
                  <div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Project Scope
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {project.scope}
                    </p>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Tech Stack
                    </div>
                    <div className="mt-1 font-mono text-xs text-slate-800 dark:text-slate-200">
                      {project.techStack.join(" · ")}
                    </div>
                  </div>
                  {project.pitch && (
                    <div>
                      <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Showcase Pitch
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {project.pitch}
                      </p>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-7">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Implementation Steps
                  </div>
                  <div className="mt-2 divide-y divide-slate-200 dark:divide-slate-800">
                    {project.steps.map((step) => (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => toggleProjectStep(project.id, step.id)}
                        className="flex w-full items-start gap-2.5 py-2.5 text-left text-sm transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                      >
                        <span className="mt-0.5 shrink-0">
                          {step.done ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600" />
                          )}
                        </span>
                        <span
                          className={
                            step.done
                              ? "text-slate-500 line-through dark:text-slate-500"
                              : "text-slate-800 dark:text-slate-200"
                          }
                        >
                          {step.text}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => handleGenerateReadme(project)}
                  disabled={isGenerating}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60 whitespace-nowrap shrink-0 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {isGenerating ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <FileText className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {isGenerating
                      ? "Drafting README..."
                      : project.generatedReadme
                      ? "Regenerate README & Pitch"
                      : "Generate README & Pitch"}
                  </span>
                </button>

                {project.generatedReadme && (
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedReadmeId(
                        expandedReadmeId === project.id ? null : project.id
                      )
                    }
                    className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    {showReadme ? "Hide README" : "View Generated README"}
                  </button>
                )}
              </div>

              {showReadme && (
                <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-slate-600 dark:text-slate-400">
                      README.md
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(project.id, project.generatedReadme)
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      {copiedId === project.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Markdown</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                    {project.generatedReadme}
                  </pre>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
