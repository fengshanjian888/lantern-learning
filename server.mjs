import express from "express";
import OpenAI from "openai";
import { z } from "zod";
import { zodTextFormat } from "openai/helpers/zod";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { buildDemoAnalysis } from "./src/lib/demoAnalysis.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT || 4173);
const isProduction = process.argv.includes("--production");

const Analysis = z.object({
  summary: z.string(),
  confidence: z.number().min(0).max(1),
  misconception: z.string(),
  evidence: z.array(z.string()).min(2).max(3),
  conceptMap: z.array(z.object({
    label: z.string(),
    detail: z.string(),
    status: z.enum(["unstable", "next", "target"]),
  })).length(3),
  socraticQuestions: z.array(z.string()).length(3),
  microExercise: z.object({
    prompt: z.string(),
    successSignal: z.string(),
  }),
  teacherNote: z.string(),
});

app.use(express.json({ limit: "200kb" }));

app.post("/api/analyze", async (req, res) => {
  const question = String(req.body?.question || "").trim();
  const reasoning = String(req.body?.reasoning || "").trim();

  if (!question || !reasoning) {
    return res.status(400).json({ error: "Add both the problem and the learner's reasoning." });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.json({ mode: "demo", analysis: buildDemoAnalysis(question, reasoning) });
  }

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.responses.parse({
      model: "gpt-5.6",
      reasoning: { effort: "medium" },
      instructions: [
        "You are an expert learning scientist.",
        "Diagnose the learner's conceptual model from their reasoning.",
        "Never reveal the final answer directly.",
        "Generate short Socratic questions and one concrete micro-exercise.",
        "Use respectful, age-neutral language and do not make clinical claims.",
      ].join(" "),
      input: `Problem: ${question}\nLearner reasoning: ${reasoning}`,
      text: { format: zodTextFormat(Analysis, "misconception_analysis") },
    });

    return res.json({ mode: "live", analysis: response.output_parsed });
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: "The live analysis could not be completed. Try demo mode by removing the API key." });
  }
});

if (isProduction) {
  app.use(express.static(path.join(__dirname, "dist")));
  app.use((req, res, next) => {
    if (req.method !== "GET") return next();
    return res.sendFile(path.join(__dirname, "dist", "index.html"));
  });
} else {
  const { createServer } = await import("vite");
  const vite = await createServer({ server: { middlewareMode: true }, appType: "spa" });
  app.use(vite.middlewares);
}

app.listen(port, () => {
  console.log(`Lantern is running at http://localhost:${port}`);
});
