import React, { useState } from "react";
import { X } from "lucide-react";
import { useCareer } from "../context/CareerContext";
import type { AcademicYear, CareerGoal, StudentProfile } from "../types/career";

const YEARS: AcademicYear[] = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "Graduate",
];

const GOALS: { value: CareerGoal; label: string; hint: string }[] = [
  {
    value: "job",
    label: "Internship / Full-Time Job",
    hint: "Target industry roles and campus recruiting pipelines",
  },
  {
    value: "higher_studies",
    label: "Higher Studies / Research",
    hint: "Prepare for MS/PhD applications, labs, and fellowships",
  },
  {
    value: "startup",
    label: "Startup / Product Builder",
    hint: "Launch an early-stage product or join a founding team",
  },
];

export function OnboardingModal() {
  const { state, showOnboarding, setShowOnboarding, updateProfile } =
    useCareer();

  const [name, setName] = useState(state.profile.name);
  const [degreeBranch, setDegreeBranch] = useState(state.profile.degreeBranch);
  const [year, setYear] = useState<AcademicYear>(state.profile.year);
  const [skillsText, setSkillsText] = useState(state.profile.skills.join(", "));
  const [interestsText, setInterestsText] = useState(
    state.profile.interests.join(", ")
  );
  const [goal, setGoal] = useState<CareerGoal>(state.profile.goal);
  const [targetCareer, setTargetCareer] = useState(state.profile.targetCareer);
  const [careerConfusion, setCareerConfusion] = useState(
    state.profile.careerConfusion
  );
  const [error, setError] = useState("");

  if (!showOnboarding) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !degreeBranch.trim()) {
      setError("Please enter your name and degree or branch.");
      return;
    }

    const skills = skillsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const interests = interestsText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const nextProfile: StudentProfile = {
      ...state.profile,
      name: name.trim(),
      degreeBranch: degreeBranch.trim(),
      year,
      skills: skills.length > 0 ? skills : ["Problem Solving"],
      interests: interests.length > 0 ? interests : ["Technology"],
      goal,
      targetCareer: targetCareer.trim() || "Software Engineer",
      careerConfusion: careerConfusion.trim(),
      onboardingCompleted: true,
    };

    setError("");
    updateProfile(nextProfile);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2
              id="onboarding-title"
              className="font-display text-xl font-semibold text-slate-900 dark:text-slate-50"
            >
              Student Profile Setup
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Every CareerOS module reads this profile so your roadmap, learning
              plan, projects, resume, and job matches stay aligned.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowOnboarding(false)}
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            aria-label="Close profile editor"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Maya Lin"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Academic Year
              </label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value as AcademicYear)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Degree & Branch
              </label>
              <input
                type="text"
                value={degreeBranch}
                onChange={(e) => setDegreeBranch(e.target.value)}
                placeholder="e.g., B.S. Computer Science"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Current Target Career
              </label>
              <input
                type="text"
                value={targetCareer}
                onChange={(e) => setTargetCareer(e.target.value)}
                placeholder="e.g., AI Product Engineer"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Primary Career Goal
            </label>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
              {GOALS.map((g) => {
                const active = goal === g.value;
                return (
                  <button
                    key={g.value}
                    type="button"
                    onClick={() => setGoal(g.value)}
                    className={`rounded-lg border p-3 text-left transition-colors ${
                      active
                        ? "border-indigo-600 bg-indigo-50/70 text-slate-900 dark:border-indigo-400 dark:bg-indigo-950/40 dark:text-slate-50"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-slate-700"
                    }`}
                  >
                    <div className="text-sm font-semibold">{g.label}</div>
                    <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {g.hint}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Current Skills (comma-separated)
            </label>
            <input
              type="text"
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              placeholder="TypeScript, React, Python, SQL, Git"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Interests & Domains (comma-separated)
            </label>
            <input
              type="text"
              value={interestsText}
              onChange={(e) => setInterestsText(e.target.value)}
              placeholder="AI Product Engineering, Developer Tools, HCI"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              What confuses you most about your career right now?
            </label>
            <textarea
              rows={3}
              value={careerConfusion}
              onChange={(e) => setCareerConfusion(e.target.value)}
              placeholder="Share the trade-offs, uncertainties, or competing paths you are weighing..."
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setShowOnboarding(false)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
            >
              Save Profile & Sync OS
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
