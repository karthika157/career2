import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { SAMPLE_CAREEROS_STATE } from "../data/sampleState";
import type {
  AgentMessage,
  AgentProposedAction,
  ApplicationStatus,
  CareerOSState,
  CareerPathRecommendation,
  DiscoverQuizAnswers,
  JobMatchItem,
  LearnData,
  ModuleId,
  OpportunityItem,
  PortfolioProject,
  ProfessionalIdentityData,
  ProjectStatus,
  RoadmapData,
  StudentProfile,
} from "../types/career";

const STORAGE_KEY = "careeros_state_v1";

export interface ReadinessBreakdown {
  total: number;
  profileScore: number;
  roadmapScore: number;
  skillsScore: number;
  projectsScore: number;
  identityScore: number;
  marketScore: number;
  completedMilestones: number;
  totalMilestones: number;
  completedResources: number;
  totalResources: number;
  shippedProjects: number;
}

export interface ToastNotice {
  id: string;
  message: string;
  tone: "info" | "success" | "error";
}

interface CareerContextValue {
  state: CareerOSState;
  activeModule: ModuleId;
  setActiveModule: (module: ModuleId) => void;
  showOnboarding: boolean;
  setShowOnboarding: (open: boolean) => void;
  readiness: ReadinessBreakdown;
  toasts: ToastNotice[];
  pushToast: (message: string, tone?: ToastNotice["tone"]) => void;
  dismissToast: (id: string) => void;
  toggleTheme: () => void;
  updateProfile: (profile: StudentProfile) => void;
  updateQuizAnswers: (answers: DiscoverQuizAnswers) => void;
  setCareerPaths: (paths: CareerPathRecommendation[]) => void;
  selectTargetCareer: (title: string) => void;
  setRoadmap: (roadmap: RoadmapData) => void;
  toggleRoadmapMilestone: (monthNumber: number, milestoneId: string) => void;
  setLearnData: (learn: LearnData) => void;
  toggleResourceComplete: (gapId: string, resourceId: string) => void;
  setProjects: (projects: PortfolioProject[]) => void;
  toggleProjectStep: (projectId: string, stepId: string) => void;
  updateProjectStatus: (projectId: string, status: ProjectStatus) => void;
  updateProjectReadme: (projectId: string, readme: string, pitch?: string) => void;
  setOpportunities: (opportunities: OpportunityItem[]) => void;
  toggleOpportunityRegister: (id: string) => void;
  toggleOpportunityReminder: (id: string) => void;
  setIdentity: (identity: ProfessionalIdentityData) => void;
  applyAtsFix: (fixId: string) => void;
  setJobs: (jobs: JobMatchItem[]) => void;
  updateJobStatus: (jobId: string, status: ApplicationStatus) => void;
  updateJobTailoring: (
    jobId: string,
    patch: Partial<Pick<JobMatchItem, "fitScore" | "whyImAFit" | "coverLetter" | "matchedSkills" | "missingSkills" | "notes">>
  ) => void;
  addAgentMessage: (msg: AgentMessage) => void;
  setWeeklyTopThree: (items: string[]) => void;
  executeAgentAction: (messageId: string, action: AgentProposedAction) => void;
  resetDemoData: () => void;
}

const CareerContext = createContext<CareerContextValue | null>(null);

function recalculateJobMatches(
  jobs: JobMatchItem[],
  skills: string[],
  shippedCount: number
): JobMatchItem[] {
  const normalized = new Set(skills.map((s) => s.toLowerCase().trim()));
  return jobs.map((job) => {
    const allMentioned = Array.from(
      new Set([...job.matchedSkills, ...job.missingSkills])
    );
    const matchedSkills: string[] = [];
    const missingSkills: string[] = [];

    for (const req of allMentioned) {
      const lower = req.toLowerCase().trim();
      const isMatched =
        normalized.has(lower) ||
        Array.from(normalized).some(
          (sk) => sk.includes(lower) || lower.includes(sk)
        );
      if (isMatched) {
        matchedSkills.push(req);
      } else {
        missingSkills.push(req);
      }
    }

    const totalReqs = Math.max(1, allMentioned.length);
    const skillRatio = matchedSkills.length / totalReqs;
    const bonus = Math.min(10, shippedCount * 4);
    const computedScore = Math.min(
      98,
      Math.max(45, Math.round(52 + skillRatio * 38 + bonus))
    );

    return {
      ...job,
      matchedSkills,
      missingSkills,
      fitScore: computedScore,
    };
  });
}

function loadInitialState(): CareerOSState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SAMPLE_CAREEROS_STATE;
    const parsed = JSON.parse(raw) as Partial<CareerOSState>;
    if (!parsed || !parsed.profile) return SAMPLE_CAREEROS_STATE;
    return {
      ...SAMPLE_CAREEROS_STATE,
      ...parsed,
      profile: {
        ...SAMPLE_CAREEROS_STATE.profile,
        ...parsed.profile,
      },
    };
  } catch {
    return SAMPLE_CAREEROS_STATE;
  }
}

export function CareerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CareerOSState>(loadInitialState);
  const [activeModule, setActiveModule] = useState<ModuleId>("dashboard");
  const [showOnboarding, setShowOnboarding] = useState<boolean>(
    () => !loadInitialState().profile.onboardingCompleted
  );
  const [toasts, setToasts] = useState<ToastNotice[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted storage environments
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [state.theme]);

  const pushToast = (
    message: string,
    tone: ToastNotice["tone"] = "info"
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === "dark" ? "light" : "dark",
    }));
  };

  const updateProfile = (profile: StudentProfile) => {
    setState((prev) => {
      const shippedCount = prev.projects.filter((p) => p.status === "Shipped").length;
      return {
        ...prev,
        profile,
        jobs: recalculateJobMatches(prev.jobs, profile.skills, shippedCount),
      };
    });
    setShowOnboarding(false);
    pushToast("Student profile saved and synced across all modules.", "success");
  };

  const updateQuizAnswers = (quizAnswers: DiscoverQuizAnswers) => {
    setState((prev) => ({ ...prev, quizAnswers }));
  };

  const setCareerPaths = (careerPaths: CareerPathRecommendation[]) => {
    setState((prev) => ({ ...prev, careerPaths }));
  };

  const selectTargetCareer = (title: string) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        targetCareer: title,
      },
    }));
    pushToast(`Target career updated to ${title}.`, "success");
  };

  const setRoadmap = (roadmap: RoadmapData) => {
    setState((prev) => ({ ...prev, roadmap }));
  };

  const toggleRoadmapMilestone = (monthNumber: number, milestoneId: string) => {
    setState((prev) => {
      let toggledSkillTag = "";
      let becameCompleted = false;
      const months = prev.roadmap.months.map((m) => {
        if (m.monthNumber !== monthNumber) return m;
        return {
          ...m,
          milestones: m.milestones.map((ms) => {
            if (ms.id !== milestoneId) return ms;
            becameCompleted = !ms.completed;
            toggledSkillTag = ms.skillTag;
            return { ...ms, completed: !ms.completed };
          }),
        };
      });

      return {
        ...prev,
        roadmap: { ...prev.roadmap, months },
      };
    });
  };

  const setLearnData = (learn: LearnData) => {
    setState((prev) => ({ ...prev, learn }));
  };

  const toggleResourceComplete = (gapId: string, resourceId: string) => {
    let newlyLearnedSkill: string | null = null;

    setState((prev) => {
      let updatedSkills = [...prev.profile.skills];
      const skillGaps = prev.learn.skillGaps.map((gap) => {
        if (gap.id !== gapId) return gap;
        const resources = gap.resources.map((r) =>
          r.id === resourceId ? { ...r, completed: !r.completed } : r
        );
        const nowAnyCompleted = resources.some((r) => r.completed);
        const alreadyInSkills = updatedSkills.some(
          (s) => s.toLowerCase() === gap.skill.toLowerCase()
        );
        if (nowAnyCompleted && !alreadyInSkills) {
          updatedSkills = [...updatedSkills, gap.skill];
          newlyLearnedSkill = gap.skill;
        }
        return { ...gap, resources };
      });

      const shippedCount = prev.projects.filter(
        (p) => p.status === "Shipped"
      ).length;
      const updatedJobs = recalculateJobMatches(
        prev.jobs,
        updatedSkills,
        shippedCount
      );

      return {
        ...prev,
        profile: { ...prev.profile, skills: updatedSkills },
        learn: { ...prev.learn, skillGaps },
        jobs: updatedJobs,
      };
    });

    if (newlyLearnedSkill) {
      pushToast(
        `Added ${newlyLearnedSkill} to your profile skills · Job fit scores refreshed.`,
        "success"
      );
    }
  };

  const setProjects = (projects: PortfolioProject[]) => {
    setState((prev) => ({ ...prev, projects }));
  };

  const toggleProjectStep = (projectId: string, stepId: string) => {
    setState((prev) => {
      const projects = prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        const steps = p.steps.map((s) =>
          s.id === stepId ? { ...s, done: !s.done } : s
        );
        const allDone = steps.length > 0 && steps.every((s) => s.done);
        const anyDone = steps.some((s) => s.done);
        const status: ProjectStatus = allDone
          ? "Shipped"
          : anyDone
          ? "In Progress"
          : "Planned";
        return { ...p, steps, status };
      });
      const shippedCount = projects.filter((p) => p.status === "Shipped").length;
      return {
        ...prev,
        projects,
        jobs: recalculateJobMatches(prev.jobs, prev.profile.skills, shippedCount),
      };
    });
  };

  const updateProjectStatus = (projectId: string, status: ProjectStatus) => {
    setState((prev) => {
      const projects = prev.projects.map((p) =>
        p.id === projectId ? { ...p, status } : p
      );
      const shippedCount = projects.filter((p) => p.status === "Shipped").length;
      return {
        ...prev,
        projects,
        jobs: recalculateJobMatches(prev.jobs, prev.profile.skills, shippedCount),
      };
    });
    pushToast(`Project status set to ${status}.`, "success");
  };

  const updateProjectReadme = (
    projectId: string,
    generatedReadme: string,
    pitch?: string
  ) => {
    setState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId
          ? { ...p, generatedReadme, pitch: pitch ?? p.pitch }
          : p
      ),
    }));
  };

  const setOpportunities = (opportunities: OpportunityItem[]) => {
    setState((prev) => ({ ...prev, opportunities }));
  };

  const toggleOpportunityRegister = (id: string) => {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === id
          ? { ...o, registered: !o.registered, reminderSet: !o.registered ? true : o.reminderSet }
          : o
      ),
    }));
  };

  const toggleOpportunityReminder = (id: string) => {
    setState((prev) => ({
      ...prev,
      opportunities: prev.opportunities.map((o) =>
        o.id === id ? { ...o, reminderSet: !o.reminderSet } : o
      ),
    }));
  };

  const setIdentity = (identity: ProfessionalIdentityData) => {
    setState((prev) => ({ ...prev, identity }));
  };

  const applyAtsFix = (fixId: string) => {
    setState((prev) => {
      const targetFix = prev.identity.atsFixes.find((f) => f.id === fixId);
      if (!targetFix || targetFix.applied) return prev;

      const atsFixes = prev.identity.atsFixes.map((f) =>
        f.id === fixId ? { ...f, applied: true } : f
      );
      const boost = targetFix.severity === "High" ? 5 : 3;
      const nextScore = Math.min(98, prev.identity.atsScore + boost);

      let nextSummary = prev.identity.resumeSummary;
      let nextProjectBullets = [...prev.identity.projectBullets];

      if (targetFix.section.toLowerCase().includes("summary") || targetFix.section.toLowerCase().includes("verb")) {
        nextSummary = targetFix.suggestedFix;
      } else if (targetFix.section.toLowerCase().includes("impact") || targetFix.section.toLowerCase().includes("project")) {
        nextProjectBullets = [
          ...nextProjectBullets,
          targetFix.suggestedFix,
        ];
      } else {
        nextSummary = `${prev.identity.resumeSummary} Core stack includes FastAPI, REST APIs, Structured Outputs, and PostgreSQL.`;
      }

      return {
        ...prev,
        identity: {
          ...prev.identity,
          atsScore: nextScore,
          resumeSummary: nextSummary,
          projectBullets: nextProjectBullets,
          atsFixes,
        },
      };
    });
    pushToast("ATS fix applied · Resume score updated.", "success");
  };

  const setJobs = (jobs: JobMatchItem[]) => {
    setState((prev) => ({ ...prev, jobs }));
  };

  const updateJobStatus = (jobId: string, status: ApplicationStatus) => {
    setState((prev) => ({
      ...prev,
      jobs: prev.jobs.map((j) => (j.id === jobId ? { ...j, status } : j)),
    }));
    pushToast(`Application moved to ${status}.`, "success");
  };

  const updateJobTailoring = (
    jobId: string,
    patch: Partial<
      Pick<
        JobMatchItem,
        | "fitScore"
        | "whyImAFit"
        | "coverLetter"
        | "matchedSkills"
        | "missingSkills"
        | "notes"
      >
    >
  ) => {
    setState((prev) => ({
      ...prev,
      jobs: prev.jobs.map((j) => (j.id === jobId ? { ...j, ...patch } : j)),
    }));
  };

  const addAgentMessage = (msg: AgentMessage) => {
    setState((prev) => ({
      ...prev,
      agentMessages: [...prev.agentMessages, msg],
      weeklyTopThree:
        msg.weeklyTopThree && msg.weeklyTopThree.length > 0
          ? msg.weeklyTopThree
          : prev.weeklyTopThree,
    }));
  };

  const setWeeklyTopThree = (weeklyTopThree: string[]) => {
    setState((prev) => ({ ...prev, weeklyTopThree }));
  };

  const executeAgentAction = (
    messageId: string,
    action: AgentProposedAction
  ) => {
    if (action.type === "navigate_module" && action.module) {
      setActiveModule(action.module as ModuleId);
    } else if (action.type === "add_roadmap_milestone") {
      const monthNum = Math.min(6, Math.max(1, action.monthNumber ?? 1));
      const newMilestone = {
        id: `agent-ms-${Date.now()}`,
        weekLabel: action.weekLabel || "This Week",
        title: action.title || action.label,
        deliverable: action.deliverable || action.description,
        skillTag: action.skillTag || "Focus",
        completed: false,
      };
      setState((prev) => ({
        ...prev,
        roadmap: {
          ...prev.roadmap,
          months: prev.roadmap.months.map((m) =>
            m.monthNumber === monthNum
              ? { ...m, milestones: [newMilestone, ...m.milestones] }
              : m
          ),
        },
      }));
      pushToast(
        `Added milestone to Month ${monthNum} of your Roadmap.`,
        "success"
      );
    } else if (action.type === "add_skill_to_profile" && action.skill) {
      const skillToAdd = action.skill.trim();
      setState((prev) => {
        const exists = prev.profile.skills.some(
          (s) => s.toLowerCase() === skillToAdd.toLowerCase()
        );
        const skills = exists
          ? prev.profile.skills
          : [...prev.profile.skills, skillToAdd];
        const shippedCount = prev.projects.filter(
          (p) => p.status === "Shipped"
        ).length;
        return {
          ...prev,
          profile: { ...prev.profile, skills },
          jobs: recalculateJobMatches(prev.jobs, skills, shippedCount),
        };
      });
      pushToast(`Added ${skillToAdd} to profile & refreshed job fits.`, "success");
    } else if (
      action.type === "set_opportunity_reminder" &&
      action.opportunityId
    ) {
      setState((prev) => ({
        ...prev,
        opportunities: prev.opportunities.map((o) =>
          o.id === action.opportunityId ? { ...o, reminderSet: true } : o
        ),
      }));
      pushToast("Opportunity reminder pinned to Dashboard.", "success");
    } else if (action.type === "update_resume_bullet" && action.bullet) {
      setState((prev) => ({
        ...prev,
        identity: {
          ...prev.identity,
          projectBullets: [...prev.identity.projectBullets, action.bullet!],
          atsScore: Math.min(98, prev.identity.atsScore + 3),
        },
      }));
      pushToast("Added bullet to Resume & boosted ATS score.", "success");
    }

    setState((prev) => ({
      ...prev,
      agentMessages: prev.agentMessages.map((m) =>
        m.id === messageId
          ? {
              ...m,
              proposedActions: m.proposedActions?.map((a) =>
                a.id === action.id ? { ...a, executed: true } : a
              ),
            }
          : m
      ),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(SAMPLE_CAREEROS_STATE);
    setActiveModule("dashboard");
    setShowOnboarding(false);
    pushToast("Demo workspace restored to Maya Lin's sample data.", "info");
  };

  const readiness = useMemo<ReadinessBreakdown>(() => {
    const profileScore =
      state.profile.name &&
      state.profile.targetCareer &&
      state.profile.skills.length >= 3
        ? 15
        : 8;

    const allMilestones = state.roadmap.months.flatMap((m) => m.milestones);
    const completedMilestones = allMilestones.filter((m) => m.completed).length;
    const totalMilestones = allMilestones.length;
    const roadmapScore =
      totalMilestones > 0
        ? Math.round((completedMilestones / totalMilestones) * 25)
        : 0;

    const allResources = state.learn.skillGaps.flatMap((g) => g.resources);
    const completedResources = allResources.filter((r) => r.completed).length;
    const totalResources = allResources.length;
    const skillsScore =
      totalResources > 0
        ? Math.round((completedResources / totalResources) * 20)
        : 0;

    const allSteps = state.projects.flatMap((p) => p.steps);
    const doneSteps = allSteps.filter((s) => s.done).length;
    const shippedProjects = state.projects.filter(
      (p) => p.status === "Shipped"
    ).length;
    const projectsScore =
      allSteps.length > 0
        ? Math.round((doneSteps / allSteps.length) * 14 + Math.min(6, shippedProjects * 3))
        : 0;

    const identityScore = Math.round((state.identity.atsScore / 100) * 10);

    const regCount = state.opportunities.filter((o) => o.registered).length;
    const activeApps = state.jobs.filter((j) => j.status !== "Saved").length;
    const marketScore = Math.min(10, regCount * 2 + activeApps * 3);

    const total = Math.min(
      100,
      profileScore +
        roadmapScore +
        skillsScore +
        projectsScore +
        identityScore +
        marketScore
    );

    return {
      total,
      profileScore,
      roadmapScore,
      skillsScore,
      projectsScore,
      identityScore,
      marketScore,
      completedMilestones,
      totalMilestones,
      completedResources,
      totalResources,
      shippedProjects,
    };
  }, [state]);

  return (
    <CareerContext.Provider
      value={{
        state,
        activeModule,
        setActiveModule,
        showOnboarding,
        setShowOnboarding,
        readiness,
        toasts,
        pushToast,
        dismissToast,
        toggleTheme,
        updateProfile,
        updateQuizAnswers,
        setCareerPaths,
        selectTargetCareer,
        setRoadmap,
        toggleRoadmapMilestone,
        setLearnData,
        toggleResourceComplete,
        setProjects,
        toggleProjectStep,
        updateProjectStatus,
        updateProjectReadme,
        setOpportunities,
        toggleOpportunityRegister,
        toggleOpportunityReminder,
        setIdentity,
        applyAtsFix,
        setJobs,
        updateJobStatus,
        updateJobTailoring,
        addAgentMessage,
        setWeeklyTopThree,
        executeAgentAction,
        resetDemoData,
      }}
    >
      {children}
    </CareerContext.Provider>
  );
}

export function useCareer() {
  const ctx = useContext(CareerContext);
  if (!ctx) throw new Error("useCareer must be used inside CareerProvider");
  return ctx;
}
