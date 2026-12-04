export type ModuleId =
  | "dashboard"
  | "discover"
  | "roadmap"
  | "learn"
  | "projects"
  | "opportunities"
  | "identity"
  | "jobs"
  | "agent";

export type CareerGoal = "job" | "higher_studies" | "startup";

export type AcademicYear =
  | "1st Year"
  | "2nd Year"
  | "3rd Year"
  | "4th Year"
  | "Graduate";

export interface StudentProfile {
  name: string;
  degreeBranch: string;
  year: AcademicYear;
  skills: string[];
  interests: string[];
  goal: CareerGoal;
  careerConfusion: string;
  targetCareer: string;
  avatarUrl: string;
  onboardingCompleted: boolean;
}

export interface DiscoverQuizAnswers {
  workStyle: string;
  problemPreference: string;
  environment: string;
  riskTolerance: string;
  technicalDepth: string;
}

export interface CareerPathRecommendation {
  id: string;
  title: string;
  matchScore: number;
  reasoning: string;
  salaryRange: string;
  demandOutlook: string;
  keySkills: string[];
  nextRoleStep: string;
}

export interface RoadmapMilestone {
  id: string;
  weekLabel: string;
  title: string;
  deliverable: string;
  skillTag: string;
  completed: boolean;
}

export interface RoadmapMonth {
  monthNumber: number;
  theme: string;
  goal: string;
  milestones: RoadmapMilestone[];
}

export interface RoadmapData {
  targetCareer: string;
  summary: string;
  months: RoadmapMonth[];
}

export interface LearningResource {
  id: string;
  title: string;
  provider: string;
  format: string;
  duration: string;
  url: string;
  completed: boolean;
}

export interface SkillGapItem {
  id: string;
  skill: string;
  priority: "Critical" | "High" | "Moderate" | string;
  currentLevel: string;
  targetLevel: string;
  reason: string;
  resources: LearningResource[];
}

export interface StudyDayPlan {
  day: string;
  focus: string;
  hours: string;
  task: string;
}

export interface LearnData {
  skillGaps: SkillGapItem[];
  weeklyStudyPlan: StudyDayPlan[];
}

export type ProjectStatus = "Planned" | "In Progress" | "Shipped";

export interface ProjectStep {
  id: string;
  text: string;
  done: boolean;
}

export interface PortfolioProject {
  id: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced" | string;
  tagline: string;
  scope: string;
  techStack: string[];
  steps: ProjectStep[];
  status: ProjectStatus;
  generatedReadme: string;
  pitch?: string;
}

export interface OpportunityItem {
  id: string;
  title: string;
  organizer: string;
  type: "Hackathon" | "Competition" | "Fellowship" | "Conference" | string;
  deadline: string;
  prizeOrOutcome: string;
  mode: "Online" | "Hybrid" | "In-Person" | string;
  matchReason: string;
  requiredSkills: string[];
  url: string;
  registered: boolean;
  reminderSet: boolean;
}

export interface AtsFixItem {
  id: string;
  severity: "High" | "Medium" | "Low" | string;
  section: string;
  issue: string;
  suggestedFix: string;
  applied: boolean;
}

export interface ProfessionalIdentityData {
  resumeSummary: string;
  experienceBullets: string[];
  projectBullets: string[];
  linkedinHeadline: string;
  linkedinAbout: string;
  githubBio: string;
  atsScore: number;
  atsFixes: AtsFixItem[];
}

export type ApplicationStatus = "Saved" | "Applied" | "Interview" | "Offer";

export interface JobMatchItem {
  id: string;
  company: string;
  role: string;
  location: string;
  type: string;
  compensation: string;
  deadline: string;
  fitScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  whyImAFit: string;
  coverLetter: string;
  status: ApplicationStatus;
  notes?: string;
}

export interface AgentNudge {
  kind: "deadline" | "skill_gap" | "momentum" | string;
  title: string;
  detail: string;
}

export interface AgentProposedAction {
  id: string;
  type:
    | "add_roadmap_milestone"
    | "add_skill_to_profile"
    | "set_opportunity_reminder"
    | "navigate_module"
    | "update_resume_bullet"
    | string;
  label: string;
  description: string;
  monthNumber?: number;
  weekLabel?: string;
  title?: string;
  deliverable?: string;
  skillTag?: string;
  skill?: string;
  opportunityId?: string;
  module?: ModuleId | string;
  bullet?: string;
  executed?: boolean;
}

export interface AgentMessage {
  id: string;
  role: "user" | "agent";
  content: string;
  timestamp: string;
  weeklyTopThree?: string[];
  nudges?: AgentNudge[];
  proposedActions?: AgentProposedAction[];
}

export interface CareerOSState {
  profile: StudentProfile;
  quizAnswers: DiscoverQuizAnswers;
  careerPaths: CareerPathRecommendation[];
  roadmap: RoadmapData;
  learn: LearnData;
  projects: PortfolioProject[];
  opportunities: OpportunityItem[];
  identity: ProfessionalIdentityData;
  jobs: JobMatchItem[];
  agentMessages: AgentMessage[];
  weeklyTopThree: string[];
  theme: "light" | "dark";
}
