import { GoogleGenAI, Type } from "@google/genai";

const MODEL_NAME = "gemini-4-hydrogen";

function getClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === "" || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error(
      "GEMINI_API_KEY is not configured. Please add it in the Settings > Secrets panel."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function generateStructuredJson<T>(
  systemInstruction: string,
  prompt: string,
  responseSchema: Record<string, unknown>
): Promise<T> {
  const ai = getClient();
  const maxAttempts = 2;
  let lastError: unknown;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema,
        },
      });
      const raw = (response.text ?? "").trim();
      if (!raw) {
        throw new Error("Gemini returned an empty response.");
      }
      return JSON.parse(raw) as T;
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      if (
        msg.includes("API_KEY") ||
        msg.includes("PERMISSION_DENIED") ||
        msg.includes("403") ||
        msg.includes("400")
      ) {
        break;
      }
      if (attempt < maxAttempts - 1) {
        await new Promise((r) => setTimeout(r, 600));
      }
    }
  }

  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

export async function runDiscover(profile: unknown, quizAnswers: unknown) {
  const systemInstruction =
    "You are a practical, realistic university career advisor for college students. Recommend 4 concrete, distinct career paths tailored to the student's degree, skills, interests, goal, confusion, and quiz responses. Be honest about match %, reasoning, entry-level US/global salary outlook, and hiring demand.";

  const prompt = `Student Profile:\n${JSON.stringify(profile, null, 2)}\n\nDiscovery Quiz Answers:\n${JSON.stringify(quizAnswers, null, 2)}\n\nReturn 4 tailored career paths ranked by matchScore (highest first).`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      paths: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            matchScore: { type: Type.INTEGER },
            reasoning: { type: Type.STRING },
            salaryRange: { type: Type.STRING },
            demandOutlook: { type: Type.STRING },
            keySkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            nextRoleStep: { type: Type.STRING },
          },
          required: [
            "id",
            "title",
            "matchScore",
            "reasoning",
            "salaryRange",
            "demandOutlook",
            "keySkills",
            "nextRoleStep",
          ],
        },
      },
    },
    required: ["paths"],
  };

  return generateStructuredJson<{ paths: unknown[] }>(
    systemInstruction,
    prompt,
    schema
  );
}

export async function runRoadmap(profile: unknown, targetCareer: string) {
  const systemInstruction =
    "You are an expert technical career mentor. Create an actionable, realistic 6-month career roadmap for a college student targeting the specified career. Each month must have a focused theme, measurable goal, and 3 concrete weekly/biweekly milestones with clear deliverables.";

  const prompt = `Student Profile:\n${JSON.stringify(profile, null, 2)}\n\nTarget Career: ${targetCareer}\n\nGenerate a 6-month roadmap (Months 1 to 6), each with 3 milestones.`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      targetCareer: { type: Type.STRING },
      summary: { type: Type.STRING },
      months: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            monthNumber: { type: Type.INTEGER },
            theme: { type: Type.STRING },
            goal: { type: Type.STRING },
            milestones: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  weekLabel: { type: Type.STRING },
                  title: { type: Type.STRING },
                  deliverable: { type: Type.STRING },
                  skillTag: { type: Type.STRING },
                },
                required: ["id", "weekLabel", "title", "deliverable", "skillTag"],
              },
            },
          },
          required: ["monthNumber", "theme", "goal", "milestones"],
        },
      },
    },
    required: ["targetCareer", "summary", "months"],
  };

  return generateStructuredJson(systemInstruction, prompt, schema);
}

export async function runLearn(profile: unknown, targetCareer: string) {
  const systemInstruction =
    "You are a curriculum designer for college students. Analyze skill gaps between the student's current skills and their target role. Recommend genuinely free, well-known courses, official docs, or open curricula (e.g. CS50, Full Stack Open, fast.ai, freeCodeCamp, MIT OCW, official documentation) and build a balanced weekly study schedule that fits alongside college classes.";

  const prompt = `Student Profile:\n${JSON.stringify(profile, null, 2)}\n\nTarget Career: ${targetCareer}\n\nIdentify 4-5 high-leverage skill gaps with 2 free resources each, plus a 5-day college-friendly weekly study plan.`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      skillGaps: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            skill: { type: Type.STRING },
            priority: { type: Type.STRING },
            currentLevel: { type: Type.STRING },
            targetLevel: { type: Type.STRING },
            reason: { type: Type.STRING },
            resources: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  provider: { type: Type.STRING },
                  format: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  url: { type: Type.STRING },
                },
                required: ["id", "title", "provider", "format", "duration", "url"],
              },
            },
          },
          required: [
            "id",
            "skill",
            "priority",
            "currentLevel",
            "targetLevel",
            "reason",
            "resources",
          ],
        },
      },
      weeklyStudyPlan: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.STRING },
            focus: { type: Type.STRING },
            hours: { type: Type.STRING },
            task: { type: Type.STRING },
          },
          required: ["day", "focus", "hours", "task"],
        },
      },
    },
    required: ["skillGaps", "weeklyStudyPlan"],
  };

  return generateStructuredJson(systemInstruction, prompt, schema);
}

export async function runProjects(profile: unknown, targetCareer: string) {
  const systemInstruction =
    "You are a senior hiring manager reviewing student portfolios. Suggest 3 standout portfolio projects ranging from Beginner to Intermediate to Advanced tailored to the student's target career and current skills. Avoid cliché to-do apps or basic weather clones. Each project needs clear scope, practical tech stack, and 4 concrete build steps.";

  const prompt = `Student Profile:\n${JSON.stringify(profile, null, 2)}\n\nTarget Career: ${targetCareer}\n\nDesign 3 portfolio projects (Beginner, Intermediate, Advanced).`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      projects: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            level: { type: Type.STRING },
            tagline: { type: Type.STRING },
            scope: { type: Type.STRING },
            techStack: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            steps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ["id", "title", "level", "tagline", "scope", "techStack", "steps"],
        },
      },
    },
    required: ["projects"],
  };

  return generateStructuredJson(systemInstruction, prompt, schema);
}

export async function runProjectReadme(profile: unknown, project: unknown) {
  const systemInstruction =
    "You are a developer advocate helping a college student write an impressive, recruiter-ready GitHub README.md and concise portfolio pitch for their project.";

  const prompt = `Student Profile:\n${JSON.stringify(profile, null, 2)}\n\nProject:\n${JSON.stringify(project, null, 2)}\n\nGenerate a clean Markdown README (with overview, architecture, key features, setup) and a 2-sentence portfolio pitch.`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      pitch: { type: Type.STRING },
      readme: { type: Type.STRING },
    },
    required: ["pitch", "readme"],
  };

  return generateStructuredJson(systemInstruction, prompt, schema);
}

export async function runOpportunities(profile: unknown, targetCareer: string) {
  const systemInstruction =
    "You are a student opportunities curator. Recommend 5 relevant hackathons, coding competitions, research fellowships, or student builder programs aligned with the student's skills, academic year, and target career. Use realistic dates in late 2026 and early 2027 (current date is Dec 2026).";

  const prompt = `Student Profile:\n${JSON.stringify(profile, null, 2)}\n\nTarget Career: ${targetCareer}\n\nCurate 5 opportunities with ISO deadlines (YYYY-MM-DD) between 2026-12-12 and 2027-02-28.`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      opportunities: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            organizer: { type: Type.STRING },
            type: { type: Type.STRING },
            deadline: { type: Type.STRING },
            prizeOrOutcome: { type: Type.STRING },
            mode: { type: Type.STRING },
            matchReason: { type: Type.STRING },
            requiredSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            url: { type: Type.STRING },
          },
          required: [
            "id",
            "title",
            "organizer",
            "type",
            "deadline",
            "prizeOrOutcome",
            "mode",
            "matchReason",
            "requiredSkills",
            "url",
          ],
        },
      },
    },
    required: ["opportunities"],
  };

  return generateStructuredJson(systemInstruction, prompt, schema);
}

export async function runIdentity(
  profile: unknown,
  projects: unknown,
  currentIdentity: unknown
) {
  const systemInstruction =
    "You are a technical recruiter and ATS specialist. Evaluate the student's current resume draft and social profiles against their target career, compute an honest ATS compatibility score (0-100), write 4 concrete ATS fixes with exact suggested improvements, and generate a crisp resume summary, experience/project impact bullets, LinkedIn headline, LinkedIn About section, and GitHub bio.";

  const prompt = `Student Profile:\n${JSON.stringify(profile, null, 2)}\n\nPortfolio Projects:\n${JSON.stringify(projects, null, 2)}\n\nCurrent Identity Draft:\n${JSON.stringify(currentIdentity, null, 2)}\n\nEvaluate ATS readiness and return upgraded identity assets + actionable fixes.`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      atsScore: { type: Type.INTEGER },
      resumeSummary: { type: Type.STRING },
      experienceBullets: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
      projectBullets: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
      linkedinHeadline: { type: Type.STRING },
      linkedinAbout: { type: Type.STRING },
      githubBio: { type: Type.STRING },
      atsFixes: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            severity: { type: Type.STRING },
            section: { type: Type.STRING },
            issue: { type: Type.STRING },
            suggestedFix: { type: Type.STRING },
          },
          required: ["id", "severity", "section", "issue", "suggestedFix"],
        },
      },
    },
    required: [
      "atsScore",
      "resumeSummary",
      "experienceBullets",
      "projectBullets",
      "linkedinHeadline",
      "linkedinAbout",
      "githubBio",
      "atsFixes",
    ],
  };

  return generateStructuredJson(systemInstruction, prompt, schema);
}

export async function runJobs(
  profile: unknown,
  targetCareer: string,
  projects: unknown
) {
  const systemInstruction =
    "You are an early-career talent matchmaker. Generate 5 realistic internship or new-grad role matches tailored to the student's profile, skills, and portfolio projects. Include honest fit scores (0-100), matched skills, missing skills, a crisp 'Why I'm a fit' note, and a concise tailored cover letter.";

  const prompt = `Student Profile:\n${JSON.stringify(profile, null, 2)}\n\nTarget Career: ${targetCareer}\n\nProjects:\n${JSON.stringify(projects, null, 2)}\n\nReturn 5 matched internship/new-grad roles with deadlines in Dec 2026 - Feb 2027.`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      jobs: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            company: { type: Type.STRING },
            role: { type: Type.STRING },
            location: { type: Type.STRING },
            type: { type: Type.STRING },
            compensation: { type: Type.STRING },
            deadline: { type: Type.STRING },
            fitScore: { type: Type.INTEGER },
            matchedSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            missingSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            whyImAFit: { type: Type.STRING },
            coverLetter: { type: Type.STRING },
          },
          required: [
            "id",
            "company",
            "role",
            "location",
            "type",
            "compensation",
            "deadline",
            "fitScore",
            "matchedSkills",
            "missingSkills",
            "whyImAFit",
            "coverLetter",
          ],
        },
      },
    },
    required: ["jobs"],
  };

  return generateStructuredJson(systemInstruction, prompt, schema);
}

export async function runJobTailor(
  profile: unknown,
  projects: unknown,
  job: unknown
) {
  const systemInstruction =
    "You are an executive career coach. Tailor a 'Why I'm a fit' pitch (3-4 sentences referencing specific projects and skills) and a crisp, non-generic cover letter (180-220 words) for the student applying to this specific role.";

  const prompt = `Student Profile:\n${JSON.stringify(profile, null, 2)}\n\nProjects:\n${JSON.stringify(projects, null, 2)}\n\nTarget Job:\n${JSON.stringify(job, null, 2)}`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      fitScore: { type: Type.INTEGER },
      whyImAFit: { type: Type.STRING },
      coverLetter: { type: Type.STRING },
      matchedSkills: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
      missingSkills: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
    },
    required: [
      "fitScore",
      "whyImAFit",
      "coverLetter",
      "matchedSkills",
      "missingSkills",
    ],
  };

  return generateStructuredJson(systemInstruction, prompt, schema);
}

export async function runAgent(
  message: string,
  mode: string,
  fullState: unknown
) {
  const systemInstruction = `You are the CareerOS Persistent Agent — the intelligent coordinator across all 8 career modules for a college student.
You have full visibility into the student's profile, career discovery paths, 6-month roadmap, skill gaps, portfolio projects, opportunities & deadlines, ATS resume/identity score, and job application tracker.
Current date: December 3, 2026.

Rules:
1. Reference the student's actual data (specific deadlines, incomplete milestones, critical skill gaps, project steps, ATS fixes, or saved jobs).
2. Provide concise, warm, direct guidance in 'reply'.
3. Return 2-3 high-signal 'nudges' (covering upcoming deadlines, skill gaps, or momentum).
4. Propose 2-4 concrete 'proposedActions' that the student can trigger in one click inside CareerOS.
Valid action types for proposedActions:
- "add_roadmap_milestone": payload needs { "monthNumber": number (1-6), "weekLabel": string, "title": string, "deliverable": string, "skillTag": string }
- "add_skill_to_profile": payload needs { "skill": string }
- "set_opportunity_reminder": payload needs { "opportunityId": string, "title": string }
- "navigate_module": payload needs { "module": "dashboard" | "discover" | "roadmap" | "learn" | "projects" | "opportunities" | "identity" | "jobs" }
- "update_resume_bullet": payload needs { "bullet": string }`;

  const prompt = `Mode: ${mode}\nUser Question/Intent: ${message}\n\nFull CareerOS Ecosystem State:\n${JSON.stringify(fullState, null, 2)}`;

  const schema = {
    type: Type.OBJECT,
    properties: {
      reply: { type: Type.STRING },
      weeklyTopThree: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
      },
      nudges: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            kind: { type: Type.STRING },
            title: { type: Type.STRING },
            detail: { type: Type.STRING },
          },
          required: ["kind", "title", "detail"],
        },
      },
      proposedActions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            type: { type: Type.STRING },
            label: { type: Type.STRING },
            description: { type: Type.STRING },
            monthNumber: { type: Type.INTEGER },
            weekLabel: { type: Type.STRING },
            title: { type: Type.STRING },
            deliverable: { type: Type.STRING },
            skillTag: { type: Type.STRING },
            skill: { type: Type.STRING },
            opportunityId: { type: Type.STRING },
            module: { type: Type.STRING },
            bullet: { type: Type.STRING },
          },
          required: ["id", "type", "label", "description"],
        },
      },
    },
    required: ["reply", "weeklyTopThree", "nudges", "proposedActions"],
  };

  return generateStructuredJson(systemInstruction, prompt, schema);
}
