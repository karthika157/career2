import type { CareerOSState } from "../types/career";

export const SAMPLE_CAREEROS_STATE: CareerOSState = {
  theme: "light",
  profile: {
    name: "Maya Lin",
    degreeBranch: "B.S. Computer Science & Cognitive Systems",
    year: "3rd Year",
    skills: ["TypeScript", "React", "Python", "SQL", "Git", "Tailwind CSS"],
    interests: [
      "AI Product Engineering",
      "Developer Tools",
      "Full-Stack Web",
      "Human-Computer Interaction",
    ],
    goal: "job",
    careerConfusion:
      "I enjoy both frontend product craft and experimenting with LLMs, so I am torn between applying for traditional SWE internships, pursuing ML research grad school, or targeting AI product engineering roles.",
    targetCareer: "AI Product Engineer",
    avatarUrl: "/src/assets/images/student_avatar_1796360939358.jpg",
    onboardingCompleted: true,
  },
  quizAnswers: {
    workStyle: "Shipping end-to-end user-facing tools rapidly",
    problemPreference: "Turning messy LLM capabilities into reliable UX",
    environment: "High-ownership product team or fast-growing startup",
    riskTolerance: "Moderate — internship first, open to startups later",
    technicalDepth: "Full-stack TypeScript paired with Python AI services",
  },
  careerPaths: [
    {
      id: "path-ai-product",
      title: "AI Product Engineer",
      matchScore: 93,
      reasoning:
        "Bridges your React/TypeScript UI fluency and Python curiosity without requiring a PhD. You build evaluation loops, structured outputs, and intuitive workflows around foundation models.",
      salaryRange: "$115k – $155k (New Grad) · $48 – $65/hr Intern",
      demandOutlook: "Very High (+38% YoY campus & startup demand)",
      keySkills: [
        "TypeScript",
        "React",
        "FastAPI",
        "LLM Evals",
        "RAG Pipelines",
      ],
      nextRoleStep: "Summer 2027 AI Product / Full-Stack Engineering Internship",
    },
    {
      id: "path-fullstack",
      title: "Full-Stack Software Engineer",
      matchScore: 88,
      reasoning:
        "Strong alignment with your existing TypeScript, React, and SQL stack. Offers the broadest internship funnel across major tech companies while letting you join AI-adjacent product teams.",
      salaryRange: "$110k – $145k (New Grad) · $45 – $60/hr Intern",
      demandOutlook: "High (Steady core engineering hiring)",
      keySkills: ["TypeScript", "React", "Node.js", "PostgreSQL", "Docker"],
      nextRoleStep: "Summer 2027 SWE Intern applications by late December",
    },
    {
      id: "path-applied-ml",
      title: "Applied ML Engineer",
      matchScore: 80,
      reasoning:
        "Leans deeper into Python, retrieval ranking, and model fine-tuning. Worth exploring if you enjoy benchmarking accuracy and latency over UI craft.",
      salaryRange: "$125k – $165k (New Grad) · $50 – $68/hr Intern",
      demandOutlook: "High (Competitive; favors research or strong eval projects)",
      keySkills: ["Python", "PyTorch", "Vector Search", "FastAPI", "Eval Harnesses"],
      nextRoleStep: "Complete RAG Evaluation project & campus research lab sprint",
    },
    {
      id: "path-design-eng",
      title: "Design Engineer (Developer Tools)",
      matchScore: 76,
      reasoning:
        "Combines your HCI interest with crisp frontend architecture. Ideal if you love micro-interactions, canvas editors, and developer workflows.",
      salaryRange: "$110k – $148k (New Grad) · $44 – $58/hr Intern",
      demandOutlook: "Growing (Niche, portfolio-driven hiring)",
      keySkills: ["React", "TypeScript", "CSS Motion", "Accessibility", "WebGL/SVG"],
      nextRoleStep: "Ship an open-source UI component or developer utility",
    },
  ],
  roadmap: {
    targetCareer: "AI Product Engineer",
    summary:
      "A 6-month plan built around your 3rd-year schedule to close Python backend & AI eval gaps, ship 2 standout portfolio systems, and convert Summer 2027 internship interviews.",
    months: [
      {
        monthNumber: 1,
        theme: "Backend AI Services & Structured Outputs",
        goal: "Move beyond frontend prototypes by building typed Python APIs and deterministic LLM evaluation scripts.",
        milestones: [
          {
            id: "m1-w1",
            weekLabel: "Week 1–2",
            title: "Build FastAPI async inference wrapper",
            deliverable: "Typed REST endpoint with Pydantic validation & streaming",
            skillTag: "FastAPI",
            completed: true,
          },
          {
            id: "m1-w2",
            weekLabel: "Week 3",
            title: "Ship Prompt Eval Bench (Beginner Project)",
            deliverable: "CLI & web diff table comparing 20 test cases across prompts",
            skillTag: "LLM Evals",
            completed: true,
          },
          {
            id: "m1-w3",
            weekLabel: "Week 4",
            title: "Refactor resume bullets & ATS fixes",
            deliverable: "Score 85+ on CareerOS ATS audit before January waves",
            skillTag: "Resume",
            completed: false,
          },
        ],
      },
      {
        monthNumber: 2,
        theme: "Retrieval, Embeddings & Hackathon Proof",
        goal: "Demonstrate production retrieval skills and ship under deadline at a major collegiate hackathon.",
        milestones: [
          {
            id: "m2-w1",
            weekLabel: "Week 5–6",
            title: "Implement hybrid vector + BM25 search",
            deliverable: "Benchmarked retrieval module with recall@5 metrics",
            skillTag: "Vector Search",
            completed: false,
          },
          {
            id: "m2-w2",
            weekLabel: "Week 7",
            title: "Compete in AI Engineer Student Builders Jam",
            deliverable: "Working demo + public GitHub repository with demo video",
            skillTag: "Shipping",
            completed: false,
          },
          {
            id: "m2-w3",
            weekLabel: "Week 8",
            title: "Submit 8 tailored Tier-1 internship applications",
            deliverable: "Custom cover letters & referrals for AI product teams",
            skillTag: "Applications",
            completed: false,
          },
        ],
      },
      {
        monthNumber: 3,
        theme: "Containerization & Intermediate Portfolio System",
        goal: "Package full-stack AI apps cleanly with Docker and observable latency metrics.",
        milestones: [
          {
            id: "m3-w1",
            weekLabel: "Week 9–10",
            title: "Dockerize React + FastAPI + Postgres stack",
            deliverable: "One-command docker-compose setup deployed to cloud",
            skillTag: "Docker",
            completed: false,
          },
          {
            id: "m3-w2",
            weekLabel: "Week 11",
            title: "Launch Codebase Context Graph Explorer",
            deliverable: "Interactive dependency + semantic code search app",
            skillTag: "TypeScript",
            completed: false,
          },
          {
            id: "m3-w3",
            weekLabel: "Week 12",
            title: "Complete 15 timed DSA + API design drills",
            deliverable: "Notes on rate limiting, caching, and streaming UX",
            skillTag: "System Design",
            completed: false,
          },
        ],
      },
      {
        monthNumber: 4,
        theme: "Interview Loops & Real-World Latency Tuning",
        goal: "Excel in technical screens and system design discussions around streaming AI UX.",
        milestones: [
          {
            id: "m4-w1",
            weekLabel: "Week 13–14",
            title: "Run 4 mock full-stack & AI product interviews",
            deliverable: "Recorded walkthroughs of architecture trade-offs",
            skillTag: "Interviewing",
            completed: false,
          },
          {
            id: "m4-w2",
            weekLabel: "Week 15",
            title: "Add semantic caching & optimistic UI to capstone",
            deliverable: "Measured p95 latency drop in README benchmarks",
            skillTag: "Performance",
            completed: false,
          },
          {
            id: "m4-w3",
            weekLabel: "Week 16",
            title: "Follow up on active interview pipelines",
            deliverable: "Thank-you notes + shipped project links sent to recruiters",
            skillTag: "Networking",
            completed: false,
          },
        ],
      },
      {
        monthNumber: 5,
        theme: "Advanced Capstone & Open-Source Signal",
        goal: "Ship an advanced multi-step AI workflow and contribute a clean PR to a tool you use.",
        milestones: [
          {
            id: "m5-w1",
            weekLabel: "Week 17–18",
            title: "Build Multi-Agent Lecture Note Synthesizer",
            deliverable: "Live web app converting slides/audio to spaced-repetition decks",
            skillTag: "AI Agents",
            completed: false,
          },
          {
            id: "m5-w2",
            weekLabel: "Week 19",
            title: "Merge 1 documentation or bugfix PR in open-source AI SDK",
            deliverable: "Merged PR linked on GitHub profile & LinkedIn",
            skillTag: "Open Source",
            completed: false,
          },
          {
            id: "m5-w3",
            weekLabel: "Week 20",
            title: "Publish technical blog post on eval-driven UI",
            deliverable: "900-word writeup with architecture diagram & metrics",
            skillTag: "Writing",
            completed: false,
          },
        ],
      },
      {
        monthNumber: 6,
        theme: "Offer Evaluation & Pre-Internship Prep",
        goal: "Negotiate internship offers cleanly and prepare for Day-1 engineering velocity.",
        milestones: [
          {
            id: "m6-w1",
            weekLabel: "Week 21–22",
            title: "Compare internship offers & team scopes",
            deliverable: "Decision matrix on mentorship, return-offer rate, and stack",
            skillTag: "Offers",
            completed: false,
          },
          {
            id: "m6-w2",
            weekLabel: "Week 23",
            title: "Audit GitHub portfolio & pin top 3 repositories",
            deliverable: "Consistent READMEs, live links, and clean commit history",
            skillTag: "GitHub",
            completed: false,
          },
          {
            id: "m6-w3",
            weekLabel: "Week 24",
            title: "Set 90-day internship learning goals",
            deliverable: "Pre-onboarding checklist with manager expectations",
            skillTag: "Growth",
            completed: false,
          },
        ],
      },
    ],
  },
  learn: {
    skillGaps: [
      {
        id: "gap-fastapi",
        skill: "FastAPI",
        priority: "Critical",
        currentLevel: "Basic Python scripts",
        targetLevel: "Async APIs, Pydantic schemas & SSE streaming",
        reason:
          "Almost every AI Product Engineer role pairs a TypeScript/React frontend with a Python FastAPI service layer.",
        resources: [
          {
            id: "res-fastapi-1",
            title: "FastAPI Official Tutorial & Async User Guide",
            provider: "FastAPI Docs",
            format: "Interactive Docs",
            duration: "4 hrs",
            url: "https://fastapi.tiangolo.com/tutorial/",
            completed: true,
          },
          {
            id: "res-fastapi-2",
            title: "Full-Stack FastAPI + React Streaming Patterns",
            provider: "freeCodeCamp",
            format: "Video Lab",
            duration: "2.5 hrs",
            url: "https://www.freecodecamp.org/news/",
            completed: false,
          },
        ],
      },
      {
        id: "gap-evals",
        skill: "LLM Evals",
        priority: "Critical",
        currentLevel: "Manual prompt testing",
        targetLevel: "Automated assertion suites & regression benchmarks",
        reason:
          "Hiring teams distinguish serious AI builders from prompt tinkerers by whether they measure output reliability.",
        resources: [
          {
            id: "res-eval-1",
            title: "Building LLM Evals That Actually Catch Regressions",
            provider: "Hamel Husain Open Guide",
            format: "Article Series",
            duration: "2 hrs",
            url: "https://hamel.dev/blog/posts/evals/",
            completed: false,
          },
          {
            id: "res-eval-2",
            title: "Google Gemini Structured Outputs & Schema Design",
            provider: "Google AI Docs",
            format: "Documentation",
            duration: "1.5 hrs",
            url: "https://ai.google.dev/gemini-api/docs/structured-output",
            completed: false,
          },
        ],
      },
      {
        id: "gap-vector",
        skill: "Vector Search",
        priority: "High",
        currentLevel: "None",
        targetLevel: "Embeddings, chunking strategies & hybrid retrieval",
        reason:
          "Required for grounding answers in user documents, codebases, and campus knowledge bases.",
        resources: [
          {
            id: "res-vec-1",
            title: "Embeddings & Vector Databases From Scratch",
            provider: "DeepLearning.AI (Free Audit)",
            format: "Short Course",
            duration: "3 hrs",
            url: "https://www.deeplearning.ai/short-courses/",
            completed: false,
          },
          {
            id: "res-vec-2",
            title: "pgvector Hybrid Search with PostgreSQL",
            provider: "Supabase Open Guides",
            format: "Tutorial",
            duration: "1.5 hrs",
            url: "https://supabase.com/docs/guides/ai",
            completed: false,
          },
        ],
      },
      {
        id: "gap-docker",
        skill: "Docker",
        priority: "Moderate",
        currentLevel: "Basic CLI usage",
        targetLevel: "Multi-stage Dockerfiles & compose stacks",
        reason:
          "Ensures your full-stack AI projects run reproducibly for recruiters and hackathon judges.",
        resources: [
          {
            id: "res-doc-1",
            title: "Docker for Developers Workshop",
            provider: "Docker Official Curriculum",
            format: "Hands-on Guide",
            duration: "2.5 hrs",
            url: "https://docs.docker.com/get-started/",
            completed: false,
          },
        ],
      },
    ],
    weeklyStudyPlan: [
      {
        day: "Monday",
        focus: "FastAPI & Streaming",
        hours: "1.5 hrs",
        task: "Finish SSE streaming lab & add Pydantic response validation.",
      },
      {
        day: "Tuesday",
        focus: "LLM Evals",
        hours: "1.5 hrs",
        task: "Write 15 golden JSON test cases for Prompt Eval Bench.",
      },
      {
        day: "Wednesday",
        focus: "DSA & Coding Screens",
        hours: "1 hr",
        task: "Solve 2 medium graph/tree problems in Python.",
      },
      {
        day: "Thursday",
        focus: "Vector Search",
        hours: "1.5 hrs",
        task: "Experiment with chunk sizes and cosine similarity in pgvector.",
      },
      {
        day: "Saturday",
        focus: "Portfolio Build Sprint",
        hours: "3 hrs",
        task: "Ship UI polish & update README benchmarks for intermediate project.",
      },
    ],
  },
  projects: [
    {
      id: "proj-eval-bench",
      title: "Prompt Eval Bench",
      level: "Beginner",
      tagline:
        "A side-by-side prompt regression tester with JSON schema checks and latency histograms.",
      scope:
        "Allows developers to upload 20 sample inputs, compare two prompt variants against strict JSON rules, and export accuracy scores.",
      techStack: ["TypeScript", "React", "Tailwind CSS", "Node.js", "Gemini API"],
      steps: [
        { id: "p1-s1", text: "Design dataset upload & test-case table UI", done: true },
        { id: "p1-s2", text: "Build server endpoint executing parallel schema checks", done: true },
        { id: "p1-s3", text: "Render pass/fail diff matrix and p95 latency summary", done: true },
        { id: "p1-s4", text: "Publish live demo and pin repository on GitHub", done: true },
      ],
      status: "Shipped",
      pitch:
        "Built a structured-output evaluation harness that catches prompt regressions across 20+ test cases with automated schema validation and latency tracking.",
      generatedReadme: `# Prompt Eval Bench

A lightweight evaluation workbench for testing prompt revisions against strict JSON schemas and deterministic assertions.

## Why It Matters
Small wording tweaks can silently break downstream UI parsers. Prompt Eval Bench runs side-by-side comparisons across golden datasets and reports schema validity, field accuracy, and p95 response latency.

## Architecture
- **Frontend**: React + TypeScript comparison matrix with tabular diffing
- **API Layer**: Express runner executing concurrent Gemini structured-output calls
- **Assertions**: Automated type, enum, and non-empty field validators

## Quick Start
\`\`\`bash
npm install
GEMINI_API_KEY=your_key npm run dev
\`\`\``,
    },
    {
      id: "proj-context-graph",
      title: "Codebase Context Graph Explorer",
      level: "Intermediate",
      tagline:
        "Visual dependency and semantic search explorer for medium-sized TypeScript repositories.",
      scope:
        "Parses AST imports across a GitHub repo, indexes file summaries into embeddings, and lets engineers trace cross-file impact before refactoring.",
      techStack: ["React", "TypeScript", "Python", "FastAPI", "pgvector"],
      steps: [
        { id: "p2-s1", text: "Write TypeScript AST import parser for local repos", done: true },
        { id: "p2-s2", text: "Index module summaries into FastAPI + pgvector", done: true },
        { id: "p2-s3", text: "Build interactive node-link dependency inspector", done: false },
        { id: "p2-s4", text: "Benchmark retrieval precision on 3 open-source repos", done: false },
      ],
      status: "In Progress",
      pitch:
        "Engineering an AST-aware semantic code explorer combining FastAPI + pgvector hybrid search with an interactive React dependency graph.",
      generatedReadme: "",
    },
    {
      id: "proj-lecture-synth",
      title: "Multi-Agent Lecture Note Synthesizer",
      level: "Advanced",
      tagline:
        "Turns messy university lecture transcripts and slide PDFs into verified study guides and spaced-repetition flashcards.",
      scope:
        "Orchestrates extraction, concept-linking, and self-critique verification passes with citation anchors back to exact lecture timestamps.",
      techStack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "Docker", "Gemini API"],
      steps: [
        { id: "p3-s1", text: "Build PDF & transcript chunking pipeline with citations", done: false },
        { id: "p3-s2", text: "Implement verifier pass checking claims against source text", done: false },
        { id: "p3-s3", text: "Add Anki-compatible spaced-repetition deck export", done: false },
        { id: "p3-s4", text: "Containerize stack with Docker Compose and deploy", done: false },
      ],
      status: "Planned",
      pitch: "",
      generatedReadme: "",
    },
  ],
  opportunities: [
    {
      id: "opp-ai-jam",
      title: "AI Engineer Student Builders Jam",
      organizer: "Latent Space Campus Collective",
      type: "Hackathon",
      deadline: "2026-12-14",
      prizeOrOutcome: "$8,000 grants + fast-track interviews with 6 AI startups",
      mode: "Online",
      matchReason: "Ideal showcase for your Prompt Eval Bench and React + TypeScript speed.",
      requiredSkills: ["TypeScript", "React", "Gemini API"],
      url: "https://devpost.com",
      registered: true,
      reminderSet: true,
    },
    {
      id: "opp-treehacks",
      title: "TreeHacks 2027 (AI & Developer Tools Track)",
      organizer: "Stanford University",
      type: "Hackathon",
      deadline: "2026-12-22",
      prizeOrOutcome: "Travel stipends + $15,000 track awards + sponsor recruiting",
      mode: "In-Person",
      matchReason: "Matches your HCI + Developer Tools interest; strong 3rd-year resume signal.",
      requiredSkills: ["React", "Python", "System Design"],
      url: "https://www.treehacks.com",
      registered: false,
      reminderSet: true,
    },
    {
      id: "opp-fellowship",
      title: "Open Source AI Product Fellowship (Spring Cohort)",
      organizer: "Mozilla Builders & MLH",
      type: "Fellowship",
      deadline: "2027-01-09",
      prizeOrOutcome: "$4,500 stipend + 12-week mentorship with staff engineers",
      mode: "Online",
      matchReason: "Bridges your CS + Cognitive Systems major with real open-source product shipping.",
      requiredSkills: ["TypeScript", "Python", "Git"],
      url: "https://fellowship.mlh.io",
      registered: false,
      reminderSet: false,
    },
    {
      id: "opp-hci-comp",
      title: "CHI Student Design & AI Interaction Competition",
      organizer: "ACM SIGCHI",
      type: "Competition",
      deadline: "2027-01-24",
      prizeOrOutcome: "Published abstract + conference travel grant",
      mode: "Hybrid",
      matchReason: "Great hedge if you keep graduate HCI/AI research open as a secondary path.",
      requiredSkills: ["Human-Computer Interaction", "React", "Evaluation"],
      url: "https://chi2027.acm.org",
      registered: false,
      reminderSet: false,
    },
    {
      id: "opp-campus-conf",
      title: "NextGen Systems & Applied AI Student Symposium",
      organizer: "Bay Area University Consortium",
      type: "Conference",
      deadline: "2027-02-05",
      prizeOrOutcome: "Lightning talk slot + direct recruiter coffee chats",
      mode: "In-Person",
      matchReason: "Opportunity to present your Codebase Context Graph project publicly.",
      requiredSkills: ["FastAPI", "Vector Search", "TypeScript"],
      url: "https://github.com/explore",
      registered: false,
      reminderSet: false,
    },
  ],
  identity: {
    resumeSummary:
      "3rd-year Computer Science & Cognitive Systems student focused on AI Product Engineering. Experienced in TypeScript, React, Python, and SQL with a track record of shipping structured LLM evaluation tools and responsive web interfaces.",
    experienceBullets: [
      "Undergraduate Teaching Assistant for Data Structures & Algorithms: led weekly labs for 35 students and automated grading scripts in Python, cutting grading turnaround by 40%.",
      "Frontend Engineering Contributor, Campus Course Planner: rebuilt search and schedule conflict detection in React and TypeScript for 2,400+ active semester users.",
    ],
    projectBullets: [
      "Prompt Eval Bench: built an evaluation tool in React, TypeScript, and Node.js running 20+ golden JSON schema checks with p95 latency tracking.",
      "Codebase Context Graph Explorer: developing an AST import analyzer and FastAPI vector search backend to visualize refactoring impact across TypeScript repos.",
    ],
    linkedinHeadline:
      "CS & Cognitive Systems @ Junior · Building AI Product Tools with TypeScript, React & Python · Seeking Summer 2027 SWE / AI Engineering Internships",
    linkedinAbout:
      "I am a 3rd-year Computer Science & Cognitive Systems student drawn to the intersection of human-computer interaction and applied AI. Rather than treating language models as black-box demos, I enjoy engineering the interfaces, evaluation harnesses, and backend pipelines that make AI tools dependable in daily workflows.\n\nRecently shipped Prompt Eval Bench (structured output testing + latency metrics) and currently building Codebase Context Graph Explorer with FastAPI and pgvector. Open to Summer 2027 Software Engineering and AI Product Engineering internships.",
    githubBio:
      "CS & Cognitive Systems junior. Shipping TypeScript/React interfaces, Python AI services, and practical LLM evaluation tooling.",
    atsScore: 78,
    atsFixes: [
      {
        id: "fix-1",
        severity: "High",
        section: "Skills & Keywords",
        issue: "Missing explicit backend & retrieval keywords ('FastAPI', 'REST APIs', 'JSON Schema') that AI Product SWE screeners scan for.",
        suggestedFix:
          "Add 'FastAPI, REST APIs, Structured Outputs, PostgreSQL' directly to your core technical summary and project bullets.",
        applied: false,
      },
      {
        id: "fix-2",
        severity: "High",
        section: "Project Impact Metrics",
        issue: "Codebase Context Graph bullet describes implementation ('developing an AST analyzer') without measurable performance or scale scope.",
        suggestedFix:
          "Update bullet to state concrete scale: 'Indexed 1,200+ TypeScript modules into pgvector with sub-120ms hybrid dependency lookup.'",
        applied: false,
      },
      {
        id: "fix-3",
        severity: "Medium",
        section: "Experience Action Verbs",
        issue: "Summary opens passively with '3rd-year student focused on...'. Lead with engineering output first.",
        suggestedFix:
          "Lead summary with 'Full-stack AI Product Engineer & CS Junior shipping evaluated TypeScript/React and Python systems...'",
        applied: false,
      },
      {
        id: "fix-4",
        severity: "Low",
        section: "GitHub & Portfolio Links",
        issue: "Ensure live demo URLs accompany GitHub repo links on project headers.",
        suggestedFix:
          "Pair each project title with '[Live Demo · GitHub]' metrics for 6-second recruiter skim.",
        applied: false,
      },
    ],
  },
  jobs: [
    {
      id: "job-vercel",
      company: "Vercel",
      role: "Software Engineer Intern — AI SDK & Frontend Platform",
      location: "San Francisco, CA / Hybrid",
      type: "Internship",
      compensation: "$56/hr + housing stipend",
      deadline: "2026-12-20",
      fitScore: 91,
      matchedSkills: ["TypeScript", "React", "Tailwind CSS", "Git"],
      missingSkills: ["Streaming Edge Runtime", "LLM Evals"],
      whyImAFit:
        "You already build production-grade React + TypeScript interfaces and shipped Prompt Eval Bench, which directly mirrors Vercel's focus on reliable AI SDK developer experiences.",
      coverLetter:
        "Dear Vercel Engineering Team,\n\nI am a 3rd-year Computer Science & Cognitive Systems student excited to apply for the Software Engineer Intern role on the AI SDK & Frontend Platform team. Having built daily with React, TypeScript, and Tailwind CSS, I care deeply about turning complex model capabilities into fast, predictable interfaces.\n\nMost recently, I built Prompt Eval Bench, an open-source evaluation workbench that benchmarks prompt variants against strict JSON schemas and tracks p95 latency. Previously, as a contributor to our Campus Course Planner serving 2,400+ students, I refactored state and search workflows to eliminate scheduling race conditions.\n\nI would love to bring this mix of frontend craft and structured AI reliability to Vercel this summer.\n\nBest regards,\nMaya Lin",
      status: "Applied",
      notes: "Submitted portfolio link with Prompt Eval Bench demo.",
    },
    {
      id: "job-linear",
      company: "Linear",
      role: "Product Engineering Intern",
      location: "Remote (US)",
      type: "Internship",
      compensation: "$54/hr",
      deadline: "2026-12-28",
      fitScore: 87,
      matchedSkills: ["TypeScript", "React", "SQL", "Git"],
      missingSkills: ["Local-first Sync"],
      whyImAFit:
        "Your HCI background, clean React architecture, and Course Planner user scale align strongly with Linear's craft-obsessed product engineering culture.",
      coverLetter:
        "Dear Linear Team,\n\nGreat developer tools feel effortless because hundreds of small edge cases were solved thoughtfully. As a CS & Cognitive Systems junior, that intersection of systems speed and human interaction is exactly why I want to intern on Linear's Product Engineering team.\n\nIn our Campus Course Planner used by over 2,400 students, I rebuilt conflict detection and keyboard-friendly filtering in TypeScript and React. I am also developing Codebase Context Graph Explorer to help engineers inspect cross-file dependencies rapidly.\n\nThank you for considering my application.\n\nBest,\nMaya Lin",
      status: "Saved",
      notes: "Tailor cover letter after finishing Context Graph dependency UI.",
    },
    {
      id: "job-scale",
      company: "Scale AI",
      role: "Applied AI Engineering Intern",
      location: "San Francisco, CA",
      type: "Internship",
      compensation: "$58/hr + relocation",
      deadline: "2026-12-18",
      fitScore: 82,
      matchedSkills: ["Python", "TypeScript", "SQL"],
      missingSkills: ["FastAPI", "LLM Evals", "Vector Search"],
      whyImAFit:
        "Prompt Eval Bench demonstrates evaluation rigor, and finishing your FastAPI + Vector Search gaps will push your match above 90%.",
      coverLetter:
        "Dear Scale AI Recruiting Team,\n\nI am applying for the Applied AI Engineering Intern position. While studying Computer Science & Cognitive Systems, I realized that reliability—not prompt cleverness—is the real bottleneck in shipping AI products.\n\nTo test that firsthand, I built Prompt Eval Bench to run automated JSON schema validation and regression diffing across model outputs. Combined with my Python and SQL experience from automating lab grading for 35 CS students, I am eager to help Scale's teams build rigorous evaluation and enterprise AI workflows.\n\nSincerely,\nMaya Lin",
      status: "Interview",
      notes: "Recruiter screen scheduled for Dec 11 — review FastAPI async patterns.",
    },
    {
      id: "job-notion",
      company: "Notion",
      role: "Full-Stack Software Engineer Intern",
      location: "San Francisco, CA",
      type: "Internship",
      compensation: "$55/hr",
      deadline: "2027-01-12",
      fitScore: 86,
      matchedSkills: ["TypeScript", "React", "SQL", "Python"],
      missingSkills: ["Docker"],
      whyImAFit:
        "Strong match across full-stack TypeScript/SQL and your AI note-synthesis interest.",
      coverLetter:
        "Dear Notion Engineering Team,\n\nI am excited to apply for the Full-Stack Software Engineer Intern role at Notion. Studying both Computer Science and Cognitive Systems has shaped how I build tools that organize human thinking without adding friction.\n\nAcross my Campus Course Planner work and my Prompt Eval Bench project, I focus on responsive TypeScript frontends backed by reliable schemas and SQL queries. I would be thrilled to contribute to Notion's connected workspace and AI workflows this summer.\n\nWarm regards,\nMaya Lin",
      status: "Saved",
      notes: "",
    },
    {
      id: "job-stripe",
      company: "Stripe",
      role: "Software Engineer Intern (Developer Productivity)",
      location: "Seattle, WA / SF",
      type: "Internship",
      compensation: "$57/hr + housing",
      deadline: "2027-01-15",
      fitScore: 83,
      matchedSkills: ["TypeScript", "Python", "SQL", "Git"],
      missingSkills: ["Docker", "System Design"],
      whyImAFit:
        "Your Developer Tools interest and TA automation background align well with Stripe's internal developer velocity teams.",
      coverLetter:
        "Dear Stripe University Recruiting,\n\nI am writing to apply for the Software Engineer Intern role in Developer Productivity. I love building internal tooling that removes friction for other builders—from automating Python grading workflows as a Teaching Assistant to engineering an AST-based Codebase Context Graph Explorer.\n\nThank you for your time and consideration.\n\nBest,\nMaya Lin",
      status: "Saved",
      notes: "",
    },
  ],
  weeklyTopThree: [
    "Prepare for your Scale AI recruiter screen (Dec 11) by reviewing FastAPI async streaming.",
    "Submit your AI Engineer Student Builders Jam entry before the Dec 14 deadline.",
    "Apply the 2 High-priority ATS resume fixes to lift your score from 78 to 88+ before Jan applications.",
  ],
  agentMessages: [
    {
      id: "agent-init-1",
      role: "agent",
      content:
        "Welcome back, Maya. Looking across your 8 modules, you have real momentum: Prompt Eval Bench is shipped and your Scale AI screen is coming up, while 2 deadlines sit inside the next 11 days. Here is your highest-leverage plan for this week.",
      timestamp: "2026-12-03T09:00:00Z",
      weeklyTopThree: [
        "Finish the freeCodeCamp FastAPI streaming lab so you feel sharp for Scale AI's Dec 11 screen.",
        "Register or submit your Prompt Eval Bench extension to AI Engineer Student Builders Jam by Dec 14.",
        "Apply your 2 High-severity ATS fixes in Professional Identity before applying to Vercel/Linear.",
      ],
      nudges: [
        {
          kind: "deadline",
          title: "AI Engineer Student Builders Jam closes Dec 14",
          detail: "You are already registered — finalize your 2-minute demo clip this weekend.",
        },
        {
          kind: "skill_gap",
          title: "Critical gap: LLM Evals & FastAPI",
          detail:
            "Scale AI and Vercel both list LLM Evals as a missing skill. Completing the Learn module lab will raise your job fit scores automatically.",
        },
        {
          kind: "momentum",
          title: "ATS Resume Score is 78/100",
          detail: "Applying two quick keyword & metric fixes in Identity lifts your readiness immediately.",
        },
      ],
      proposedActions: [
        {
          id: "act-init-1",
          type: "add_roadmap_milestone",
          label: "Add Scale AI Screen Prep to Month 1",
          description: "Inserts a targeted interview prep milestone into your active Month 1 roadmap.",
          monthNumber: 1,
          weekLabel: "This Week",
          title: "Scale AI Screen: FastAPI & Eval Walkthrough",
          deliverable: "2-minute architecture story for Prompt Eval Bench + async FastAPI review",
          skillTag: "Interviewing",
          executed: false,
        },
        {
          id: "act-init-2",
          type: "navigate_module",
          label: "Open Professional Identity ATS Fixes",
          description: "Jump straight to apply the 2 high-impact resume fixes.",
          module: "identity",
          executed: false,
        },
        {
          id: "act-init-3",
          type: "set_opportunity_reminder",
          label: "Confirm TreeHacks Dec 22 Reminder",
          description: "Keeps TreeHacks 2027 pinned to your upcoming dashboard deadlines.",
          opportunityId: "opp-treehacks",
          executed: false,
        },
      ],
    },
  ],
};
