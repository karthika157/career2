async function postAi<T>(endpoint: string, payload: unknown): Promise<T> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message =
      typeof data?.error === "string"
        ? data.error
        : `Request failed with status ${response.status}`;
    throw new Error(message);
  }
  return data as T;
}

export const aiApi = {
  discover: (profile: unknown, quizAnswers: unknown) =>
    postAi<{ paths: any[] }>("/api/ai/discover", { profile, quizAnswers }),

  roadmap: (profile: unknown, targetCareer: string) =>
    postAi<{ targetCareer: string; summary: string; months: any[] }>(
      "/api/ai/roadmap",
      { profile, targetCareer }
    ),

  learn: (profile: unknown, targetCareer: string) =>
    postAi<{ skillGaps: any[]; weeklyStudyPlan: any[] }>("/api/ai/learn", {
      profile,
      targetCareer,
    }),

  projects: (profile: unknown, targetCareer: string) =>
    postAi<{ projects: any[] }>("/api/ai/projects", { profile, targetCareer }),

  projectReadme: (profile: unknown, project: unknown) =>
    postAi<{ pitch: string; readme: string }>("/api/ai/project-readme", {
      profile,
      project,
    }),

  opportunities: (profile: unknown, targetCareer: string) =>
    postAi<{ opportunities: any[] }>("/api/ai/opportunities", {
      profile,
      targetCareer,
    }),

  identity: (profile: unknown, projects: unknown, currentIdentity: unknown) =>
    postAi<{
      atsScore: number;
      resumeSummary: string;
      experienceBullets: string[];
      projectBullets: string[];
      linkedinHeadline: string;
      linkedinAbout: string;
      githubBio: string;
      atsFixes: any[];
    }>("/api/ai/identity", { profile, projects, currentIdentity }),

  jobs: (profile: unknown, targetCareer: string, projects: unknown) =>
    postAi<{ jobs: any[] }>("/api/ai/jobs", { profile, targetCareer, projects }),

  jobTailor: (profile: unknown, projects: unknown, job: unknown) =>
    postAi<{
      fitScore: number;
      whyImAFit: string;
      coverLetter: string;
      matchedSkills: string[];
      missingSkills: string[];
    }>("/api/ai/job-tailor", { profile, projects, job }),

  agent: (message: string, mode: string, state: unknown) =>
    postAi<{
      reply: string;
      weeklyTopThree: string[];
      nudges: any[];
      proposedActions: any[];
    }>("/api/ai/agent", { message, mode, state }),
};
