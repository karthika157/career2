import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import {
  runDiscover,
  runRoadmap,
  runLearn,
  runProjects,
  runProjectReadme,
  runOpportunities,
  runIdentity,
  runJobs,
  runJobTailor,
  runAgent,
} from "./server/ai.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function formatError(err: unknown): { status: number; message: string } {
  const message =
    err instanceof Error ? err.message : "An unexpected AI service error occurred.";
  if (message.includes("GEMINI_API_KEY is not configured")) {
    return { status: 503, message };
  }
  if (message.includes("RESOURCE_EXHAUSTED") || message.includes("429")) {
    return {
      status: 429,
      message:
        "Gemini rate limit reached. Please wait a few seconds or check your quota in Settings > Secrets.",
    };
  }
  if (message.includes("PERMISSION_DENIED") || message.includes("API_KEY_INVALID")) {
    return {
      status: 403,
      message:
        "Gemini API key is invalid or unauthorized. Please verify GEMINI_API_KEY in Settings > Secrets.",
    };
  }
  return { status: 500, message };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/ai/discover", async (req, res) => {
    try {
      const { profile, quizAnswers } = req.body ?? {};
      const data = await runDiscover(profile, quizAnswers);
      res.json(data);
    } catch (err) {
      const { status, message } = formatError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/ai/roadmap", async (req, res) => {
    try {
      const { profile, targetCareer } = req.body ?? {};
      const data = await runRoadmap(profile, targetCareer);
      res.json(data);
    } catch (err) {
      const { status, message } = formatError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/ai/learn", async (req, res) => {
    try {
      const { profile, targetCareer } = req.body ?? {};
      const data = await runLearn(profile, targetCareer);
      res.json(data);
    } catch (err) {
      const { status, message } = formatError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/ai/projects", async (req, res) => {
    try {
      const { profile, targetCareer } = req.body ?? {};
      const data = await runProjects(profile, targetCareer);
      res.json(data);
    } catch (err) {
      const { status, message } = formatError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/ai/project-readme", async (req, res) => {
    try {
      const { profile, project } = req.body ?? {};
      const data = await runProjectReadme(profile, project);
      res.json(data);
    } catch (err) {
      const { status, message } = formatError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/ai/opportunities", async (req, res) => {
    try {
      const { profile, targetCareer } = req.body ?? {};
      const data = await runOpportunities(profile, targetCareer);
      res.json(data);
    } catch (err) {
      const { status, message } = formatError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/ai/identity", async (req, res) => {
    try {
      const { profile, projects, currentIdentity } = req.body ?? {};
      const data = await runIdentity(profile, projects, currentIdentity);
      res.json(data);
    } catch (err) {
      const { status, message } = formatError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/ai/jobs", async (req, res) => {
    try {
      const { profile, targetCareer, projects } = req.body ?? {};
      const data = await runJobs(profile, targetCareer, projects);
      res.json(data);
    } catch (err) {
      const { status, message } = formatError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/ai/job-tailor", async (req, res) => {
    try {
      const { profile, projects, job } = req.body ?? {};
      const data = await runJobTailor(profile, projects, job);
      res.json(data);
    } catch (err) {
      const { status, message } = formatError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/ai/agent", async (req, res) => {
    try {
      const { message, mode, state } = req.body ?? {};
      const data = await runAgent(message ?? "What should I do this week?", mode ?? "weekly_brief", state);
      res.json(data);
    } catch (err) {
      const { status, message } = formatError(err);
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("/{*path}", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CareerOS server listening on http://localhost:${PORT}`);
  });
}

startServer();
