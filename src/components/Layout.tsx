import React, { useState } from "react";
import {
  BookOpen,
  Bot,
  Briefcase,
  Calendar,
  Compass,
  FileBadge,
  FolderGit2,
  LayoutDashboard,
  Map,
  Menu,
  Moon,
  RotateCcw,
  Sun,
  UserCog,
  X,
} from "lucide-react";
import { useCareer } from "../context/CareerContext";
import type { ModuleId } from "../types/career";

interface NavItem {
  id: ModuleId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "discover", label: "Discover", icon: Compass },
  { id: "roadmap", label: "Roadmap", icon: Map },
  { id: "learn", label: "Learn & Upskill", icon: BookOpen },
  { id: "projects", label: "Build & Showcase", icon: FolderGit2 },
  { id: "opportunities", label: "Opportunities", icon: Calendar },
  { id: "identity", label: "Identity & ATS", icon: FileBadge },
  { id: "jobs", label: "Internships & Jobs", icon: Briefcase },
  { id: "agent", label: "AI Career Agent", icon: Bot },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const {
    state,
    activeModule,
    setActiveModule,
    setShowOnboarding,
    readiness,
    toggleTheme,
    resetDemoData,
    toasts,
    dismissToast,
  } = useCareer();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const currentNav =
    NAV_ITEMS.find((n) => n.id === activeModule) ?? NAV_ITEMS[0];

  const getModuleMetric = (id: ModuleId): string | null => {
    switch (id) {
      case "dashboard":
        return `${readiness.total}%`;
      case "roadmap":
        return `${readiness.completedMilestones}/${readiness.totalMilestones}`;
      case "learn":
        return `${readiness.completedResources}/${readiness.totalResources}`;
      case "projects":
        return `${readiness.shippedProjects}/${state.projects.length}`;
      case "opportunities":
        return `${state.opportunities.filter((o) => o.registered).length}`;
      case "identity":
        return `${state.identity.atsScore}`;
      case "jobs":
        return `${state.jobs.filter((j) => j.status !== "Saved").length}`;
      default:
        return null;
    }
  };

  const handleSelectModule = (id: ModuleId) => {
    setActiveModule(id);
    setMobileOpen(false);
  };

  const initials = state.profile.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white px-4 py-5 dark:bg-slate-900">
      <div>
        <div className="flex items-center justify-between px-2 pb-5">
          <button
            type="button"
            onClick={() => handleSelectModule("dashboard")}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 dark:text-slate-50"
          >
            CareerOS
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-1" aria-label="CareerOS Modules">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeModule === item.id;
            const metric = getModuleMetric(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectModule(item.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                    : "font-medium text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate whitespace-nowrap">{item.label}</span>
                </span>
                {metric && (
                  <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0 dark:text-slate-500">
                    {metric}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
        <div className="flex items-center gap-3 px-1">
          {!avatarFailed && state.profile.avatarUrl ? (
            <img
              src={state.profile.avatarUrl}
              alt={state.profile.name}
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="h-9 w-9 shrink-0 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-display text-xs font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              {initials || "ST"}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
              {state.profile.name}
            </div>
            <div className="truncate text-xs text-slate-500 dark:text-slate-400">
              {state.profile.year} · {state.profile.targetCareer}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              setShowOnboarding(true);
              setMobileOpen(false);
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <UserCog className="h-3.5 w-3.5" />
            <span>Profile</span>
          </button>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Demo</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Mobile Header (compact <= 56px) */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Open module navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-display text-base font-bold text-slate-900 whitespace-nowrap dark:text-slate-50">
            CareerOS
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Toggle light or dark mode"
          >
            {state.theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveModule("agent")}
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 dark:bg-indigo-500"
          >
            Ask Agent
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-50 w-72 max-w-[85vw] border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            {SidebarContent}
          </aside>
        </div>
      )}

      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        {/* Desktop Fixed Sidebar */}
        <aside className="hidden w-[260px] shrink-0 border-r border-slate-200 bg-white lg:block dark:border-slate-800 dark:bg-slate-900">
          <div className="sticky top-0 h-screen">{SidebarContent}</div>
        </aside>

        {/* Main Workspace */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Desktop Top Workspace Bar */}
          <div className="hidden h-16 items-center justify-between gap-8 border-b border-slate-200 bg-white px-8 lg:flex dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <span>CareerOS</span>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {currentNav.label}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                aria-label="Toggle theme"
              >
                {state.theme === "dark" ? (
                  <>
                    <Sun className="h-3.5 w-3.5" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>

              {activeModule !== "agent" && (
                <button
                  type="button"
                  onClick={() => setActiveModule("agent")}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-indigo-700 whitespace-nowrap shrink-0 dark:bg-indigo-500 dark:hover:bg-indigo-600"
                >
                  <Bot className="h-3.5 w-3.5" />
                  <span>Ask Career Agent</span>
                </button>
              )}
            </div>
          </div>

          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {children}
          </main>
        </div>
      </div>

      {/* Connected Experience Toasts */}
      {toasts.length > 0 && (
        <div className="fixed right-4 bottom-4 z-50 flex max-w-sm flex-col gap-2">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-xs font-medium shadow-lg ${
                toast.tone === "error"
                  ? "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
                  : toast.tone === "success"
                  ? "border-emerald-200 bg-white text-slate-900 dark:border-emerald-900 dark:bg-slate-900 dark:text-slate-100"
                  : "border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              }`}
            >
              <span>{toast.message}</span>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
