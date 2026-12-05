import "dotenv/config";
import express from "express";
import fs from "fs";
import multer from "multer";
import os from "os";
import path from "path";
import { fileURLToPath } from "url";
import {
  FunctionDeclaration,
  GoogleGenAI,
  ThinkingLevel,
  Type,
} from "@google/genai";
import {
  getAspectDimensions,
  sanitizeSvgMarkup,
  synthesizeScoreToWavBase64,
  type AiMusicScore,
} from "./server/mediaEngine.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === "production";

const upload = multer({
  dest: os.tmpdir(),
  limits: { fileSize: 100 * 1024 * 1024 },
});

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Dedicated v1beta client for TTS (`speechMetadata`, `speechConfig`), `gemini-3.5-transcribe`,
// and Interactions API features requiring v1beta (`response_modalities`, image/video generation).
const v1betaAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});
const ttsAi = v1betaAi;

const METIS_SYSTEM_PROMPT = `You are Metis, a thoughtful, highly capable multimodal generative AI.
Provide clear, accurate, well-structured answers using clean Markdown when helpful (tables, fenced code blocks with language tags, concise headings).
When analyzing uploaded images, audio, video, or documents, ground every observation directly in the provided media.`;

interface FormattedError {
  status: number;
  message: string;
  needsPaidKey?: boolean;
}

function extractCleanErrorMessage(raw: string): string {
  let current = raw.trim();
  for (let depth = 0; depth < 3; depth += 1) {
    try {
      const parsed = JSON.parse(current) as {
        error?: { message?: string };
        message?: string;
      };
      const next = parsed?.error?.message ?? parsed?.message;
      if (typeof next === "string" && next.trim()) {
        current = next.trim();
        continue;
      }
    } catch {
      const braceIdx = current.indexOf("{");
      if (braceIdx > 0) {
        try {
          const parsed = JSON.parse(current.slice(braceIdx)) as {
            error?: { message?: string };
            message?: string;
          };
          const next = parsed?.error?.message ?? parsed?.message;
          if (typeof next === "string" && next.trim()) {
            current = next.trim();
            continue;
          }
        } catch {
          // Stop unwrapping
        }
      }
    }
    break;
  }
  return current;
}

function isTransientError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err);
  return (
    /\b(503|500|502|504)\b/.test(raw) ||
    raw.includes("UNAVAILABLE") ||
    raw.includes("high demand") ||
    raw.includes("overloaded") ||
    raw.includes("DEADLINE_EXCEEDED") ||
    raw.includes("ECONNRESET")
  );
}

function isQuotaOrRateError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err);
  return (
    /\b(429|403)\b/.test(raw) ||
    raw.includes("RESOURCE_EXHAUSTED") ||
    raw.includes("quota") ||
    raw.includes("billing") ||
    raw.includes("PERMISSION_DENIED")
  );
}

function isFailoverError(err: unknown): boolean {
  return isTransientError(err) || isQuotaOrRateError(err);
}

async function withRetry<T>(
  fn: () => Promise<T>,
  retries = 2,
  baseDelayMs = 800
): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      if (attempt < retries && isTransientError(err)) {
        const delay = baseDelayMs * Math.pow(2, attempt);
        await new Promise((resolve) => setTimeout(resolve, delay));
        continue;
      }
      throw err;
    }
  }
  throw lastErr;
}

function formatGeminiError(err: unknown): FormattedError {
  const raw = err instanceof Error ? err.message : String(err);
  const cleanMsg = extractCleanErrorMessage(raw);
  const statusMatch = raw.match(/\b(400|401|403|404|429|500|503)\b/);
  const parsedStatus = statusMatch ? Number(statusMatch[1]) : 500;

  if (
    raw.includes("GEMINI_API_KEY") ||
    raw.includes("API_KEY_INVALID") ||
    raw.includes("PERMISSION_DENIED") ||
    parsedStatus === 401 ||
    parsedStatus === 403
  ) {
    return {
      status: 403,
      message:
        "Authentication failed or access was denied for this capability. Check your API key in Settings > Secrets.",
      needsPaidKey: true,
    };
  }

  if (
    raw.includes("RESOURCE_EXHAUSTED") ||
    raw.includes("quota") ||
    raw.includes("billing") ||
    parsedStatus === 429
  ) {
    return {
      status: 429,
      message:
        "Quota limit reached or this studio mode requires a billing-enabled API key. You can attach a paid key in Settings > Secrets or switch models.",
      needsPaidKey: true,
    };
  }

  if (
    parsedStatus === 503 ||
    raw.includes("UNAVAILABLE") ||
    raw.includes("high demand") ||
    raw.includes("overloaded")
  ) {
    return {
      status: 503,
      message:
        "Metis is experiencing a brief spike in demand. Please click Try Again in a moment or switch to Metis Swift.",
    };
  }

  if (raw.includes("NOT_FOUND") || parsedStatus === 404) {
    return {
      status: 404,
      message: cleanMsg.slice(0, 260),
    };
  }

  return {
    status: parsedStatus >= 400 && parsedStatus < 600 ? parsedStatus : 500,
    message: cleanMsg.length > 360 ? `${cleanMsg.slice(0, 360)}...` : cleanMsg,
  };
}

function ensureApiKey(): void {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set in environment.");
  }
}

function resolveThinkingLevel(
  model: string,
  level?: string
): ThinkingLevel | undefined {
  if (!level || level === "auto") return undefined;
  const normalized = level.toUpperCase();

  if (model === "gemini-3.1-flash-lite") {
    if (normalized === "MINIMAL") return ThinkingLevel.MINIMAL;
    if (normalized === "LOW") return ThinkingLevel.LOW;
    if (normalized === "MEDIUM") return ThinkingLevel.MEDIUM;
    if (normalized === "HIGH") return ThinkingLevel.HIGH;
    return ThinkingLevel.LOW;
  }

  if (model === "gemini-4-carbon" || model === "gemini-4-argon") {
    if (normalized === "LOW") return ThinkingLevel.LOW;
    if (normalized === "MEDIUM") return ThinkingLevel.MEDIUM;
    if (normalized === "HIGH" || normalized === "XHIGH") {
      return ThinkingLevel.HIGH;
    }
    return undefined;
  }

  // gemini-4-hydrogen & gemini-4-neon support LOW, MEDIUM, HIGH, XHIGH (never MINIMAL)
  if (normalized === "LOW") return ThinkingLevel.LOW;
  if (normalized === "MEDIUM") return ThinkingLevel.MEDIUM;
  if (normalized === "HIGH") return ThinkingLevel.HIGH;
  if (normalized === "XHIGH") {
    return (ThinkingLevel as Record<string, ThinkingLevel>).XHIGH ??
      ("XHIGH" as ThinkingLevel);
  }
  return undefined;
}

const FREE_TEXT_MODELS = new Set([
  "gemini-3.1-flash-lite",
  "gemini-4-hydrogen",
]);

function resolveFreeTextModel(requested?: string): string {
  if (requested && FREE_TEXT_MODELS.has(requested)) {
    return requested;
  }
  // Map any paid-only tier selections cleanly to free-tier models
  if (requested === "gemini-4-neon" || requested === "gemini-4-carbon") {
    return "gemini-4-hydrogen";
  }
  return "gemini-3.1-flash-lite";
}

function buildTextCandidateList(primary: string): string[] {
  const resolved = resolveFreeTextModel(primary);
  return resolved === "gemini-3.1-flash-lite"
    ? ["gemini-3.1-flash-lite", "gemini-4-hydrogen"]
    : ["gemini-4-hydrogen", "gemini-3.1-flash-lite"];
}

const ALLOWED_VOICES = new Set(["Kore", "Puck", "Charon", "Fenrir", "Zephyr"]);

async function cleanupFile(filePath?: string): Promise<void> {
  if (!filePath) return;
  try {
    await fs.promises.unlink(filePath);
  } catch {
    // Ignore cleanup errors for already-removed temp files
  }
}

async function uploadAndWaitForFile(
  filePath: string,
  mimeType: string,
  client: GoogleGenAI = ai
) {
  let uploaded = await client.files.upload({
    file: filePath,
    config: { mimeType },
  });

  const maxAttempts = 45;
  let attempts = 0;
  while (uploaded.state === "PROCESSING" && attempts < maxAttempts) {
    attempts += 1;
    await new Promise((resolve) => setTimeout(resolve, 4000));
    uploaded = await client.files.get({ name: uploaded.name || "" });
  }

  if (uploaded.state === "FAILED") {
    throw new Error("Uploaded media processing failed.");
  }
  return uploaded;
}

interface IncomingMemory {
  id?: string;
  category?: string;
  content?: string;
  reinforcements?: number;
}

function formatMemoryBlock(memories: unknown): string {
  if (!Array.isArray(memories) || memories.length === 0) return "";
  const lines = (memories as IncomingMemory[])
    .filter((m) => typeof m?.content === "string" && m.content.trim().length > 0)
    .slice(0, 24)
    .map((m) => `- [${m.category || "fact"}] ${m.content!.trim()}`);
  if (lines.length === 0) return "";
  return `\n\nPersistent Self-Learned Memory (apply these learned user preferences, verified facts, and procedural playbooks naturally):\n${lines.join("\n")}`;
}

// Safe recursive-descent arithmetic evaluator (zero eval/Function usage)
function safeEvaluateMath(rawExpression: string): number {
  const expr = rawExpression.replace(/\s+/g, "");
  if (!expr || expr.length > 240) {
    throw new Error("Expression is empty or too long.");
  }
  if (!/^[0-9+\-*/^().,a-zA-Z]+$/.test(expr)) {
    throw new Error("Expression contains unsupported characters.");
  }

  let pos = 0;

  const peek = () => expr[pos] ?? "";
  const consume = () => expr[pos++] ?? "";

  const parseExpression = (): number => {
    let left = parseTerm();
    while (peek() === "+" || peek() === "-") {
      const op = consume();
      const right = parseTerm();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  };

  const parseTerm = (): number => {
    let left = parsePower();
    while (peek() === "*" || peek() === "/") {
      const op = consume();
      const right = parsePower();
      if (op === "/") {
        if (right === 0) throw new Error("Division by zero.");
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  };

  const parsePower = (): number => {
    let base = parseUnary();
    if (peek() === "^") {
      consume();
      const exp = parsePower();
      base = Math.pow(base, exp);
    }
    return base;
  };

  const parseUnary = (): number => {
    if (peek() === "-") {
      consume();
      return -parseUnary();
    }
    if (peek() === "+") {
      consume();
      return parseUnary();
    }
    return parsePrimary();
  };

  const parsePrimary = (): number => {
    if (peek() === "(") {
      consume();
      const val = parseExpression();
      if (consume() !== ")") throw new Error("Mismatched parentheses.");
      return val;
    }

    if (/[a-zA-Z]/.test(peek())) {
      let ident = "";
      while (/[a-zA-Z]/.test(peek())) ident += consume();
      const lower = ident.toLowerCase();
      if (lower === "pi") return Math.PI;
      if (lower === "e") return Math.E;
      if (consume() !== "(") {
        throw new Error(`Unknown identifier: ${ident}`);
      }
      const args: number[] = [];
      if (peek() !== ")") {
        args.push(parseExpression());
        while (peek() === ",") {
          consume();
          args.push(parseExpression());
        }
      }
      if (consume() !== ")") throw new Error("Missing closing parenthesis.");
      if (lower === "sqrt") return Math.sqrt(args[0]);
      if (lower === "abs") return Math.abs(args[0]);
      if (lower === "round") return Math.round(args[0]);
      if (lower === "floor") return Math.floor(args[0]);
      if (lower === "ceil") return Math.ceil(args[0]);
      if (lower === "log") return Math.log(args[0]);
      if (lower === "log10") return Math.log10(args[0]);
      if (lower === "pow") return Math.pow(args[0], args[1] ?? 1);
      if (lower === "min") return Math.min(...args);
      if (lower === "max") return Math.max(...args);
      if (lower === "avg") {
        return args.reduce((sum, n) => sum + n, 0) / Math.max(1, args.length);
      }
      throw new Error(`Unsupported function: ${ident}`);
    }

    let numStr = "";
    while (/[0-9.]/.test(peek())) numStr += consume();
    const num = Number(numStr);
    if (!numStr || Number.isNaN(num)) {
      throw new Error(`Unexpected token near position ${pos}.`);
    }
    return num;
  };

  const value = parseExpression();
  if (pos < expr.length) {
    throw new Error(`Unexpected trailing character '${expr[pos]}'.`);
  }
  if (!Number.isFinite(value)) {
    throw new Error("Result is not a finite number.");
  }
  return value;
}

const AGENT_TOOL_DECLARATIONS: FunctionDeclaration[] = [
  {
    name: "plan_subtasks",
    description:
      "Create or update the ordered step-by-step execution checklist for the user's goal. Call this early to structure complex tasks and update statuses as steps finish.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        tasks: {
          type: Type.ARRAY,
          description: "Ordered list of subtasks with status.",
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: "Short unique id like t1" },
              title: { type: Type.STRING, description: "Concise action item" },
              status: {
                type: Type.STRING,
                description: "One of: pending, in_progress, done",
              },
            },
            required: ["id", "title", "status"],
          },
        },
      },
      required: ["tasks"],
    },
  },
  {
    name: "recall_memory",
    description:
      "Search Metis's persistent long-term Memory Vault for past user preferences, playbooks, verified facts, or reflections relevant to the current goal.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        query: {
          type: Type.STRING,
          description: "Keywords to search inside persistent memory",
        },
        category: {
          type: Type.STRING,
          description:
            "Optional category filter: preference, playbook, fact, or reflection",
        },
      },
      required: ["query"],
    },
  },
  {
    name: "save_memory",
    description:
      "Persist a newly discovered durable user preference, verified fact, or reusable procedural playbook into Metis's long-term Memory Vault so future runs improve.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        category: {
          type: Type.STRING,
          description: "One of: preference, playbook, fact, reflection",
        },
        content: {
          type: Type.STRING,
          description: "Concise, reusable memory statement (under 200 chars)",
        },
      },
      required: ["category", "content"],
    },
  },
  {
    name: "run_calculation",
    description:
      "Evaluate an exact mathematical expression (supports +, -, *, /, ^, parentheses, sqrt, pow, abs, round, log, min, max, avg) for verified financial, scientific, or statistical numbers.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        label: {
          type: Type.STRING,
          description: "Human-readable name for this calculation",
        },
        expression: {
          type: Type.STRING,
          description: "Math expression, e.g. 125000 * (1 + 0.14)^3",
        },
      },
      required: ["label", "expression"],
    },
  },
  {
    name: "synthesize_media_brief",
    description:
      "Prepare a production-ready creative prompt handoff for Metis's Image Studio, Video Studio, or Audio Studio when the user's goal benefits from visual, motion, or audio deliverables.",
    parameters: {
      type: Type.OBJECT,
      properties: {
        studio: {
          type: Type.STRING,
          description: "Target studio: image, video, or audio",
        },
        title: {
          type: Type.STRING,
          description: "Short descriptive title for the creative asset",
        },
        prompt: {
          type: Type.STRING,
          description:
            "Detailed, ready-to-run prompt tailored to that studio modality",
        },
      },
      required: ["studio", "title", "prompt"],
    },
  },
];

const AGENT_SYSTEM_PROMPT = `You are Metis Autonomous Agent — a self-learning, goal-driven multimodal agent.
Follow a rigorous Plan → Act → Observe → Reflect workflow:
1. For any non-trivial goal, start by calling \`plan_subtasks\` to lay out a crisp 3-5 step plan.
2. Call \`recall_memory\` if past user preferences, playbooks, or facts could sharpen your work.
3. Use \`run_calculation\` for any non-trivial math, projections, or ratios so every number is verified.
4. When live web facts or current information help, use Google Search grounding seamlessly.
5. If the goal involves visual, video, or audio concepts (campaigns, storyboards, branding, podcasts, scores), call \`synthesize_media_brief\` to create one-click Studio Handoffs.
6. If you discover a durable user preference, constraint, or reusable lesson during the task, call \`save_memory\` so you remember it across sessions.
7. Once subtasks are complete, update \`plan_subtasks\` (marking steps done) or proceed directly to a crisp, executive-grade Markdown final deliverable grounded in your tool outputs.`;

function buildApiRouter(): express.Router {
  const router = express.Router();

  // 1. Streaming Multimodal Chat (SSE)
  router.post("/chat/stream", async (req, res) => {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    const sendEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      ensureApiKey();
      const {
        messages = [],
        model: requestedModel = "gemini-3.1-flash-lite",
        thinkingLevel = "auto",
        useSearch = false,
        useUrlContext = false,
        systemInstruction = "",
        memories = [],
      } = req.body ?? {};

      const model = resolveFreeTextModel(requestedModel);

      if (!Array.isArray(messages) || messages.length === 0) {
        sendEvent({ type: "error", message: "Message list cannot be empty." });
        res.end();
        return;
      }

      const contents = messages.map(
        (msg: {
          role: string;
          text?: string;
          attachments?: Array<{
            mimeType: string;
            data: string;
            name?: string;
          }>;
        }) => {
          const parts: Array<Record<string, unknown>> = [];
          if (Array.isArray(msg.attachments)) {
            for (const att of msg.attachments) {
              if (att?.data && att?.mimeType) {
                parts.push({
                  inlineData: {
                    mimeType: att.mimeType,
                    data: att.data,
                  },
                });
              }
            }
          }
          if (msg.text && msg.text.trim()) {
            parts.push({ text: msg.text });
          }
          if (parts.length === 0) {
            parts.push({ text: "Please inspect the attached media." });
          }
          return {
            role: msg.role === "model" ? "model" : "user",
            parts,
          };
        }
      );

      const memoryContext = formatMemoryBlock(memories);
      const buildConfigForModel = (
        targetModel: string,
        allowSearch: boolean,
        allowUrl: boolean
      ) => {
        const resolvedThinking = resolveThinkingLevel(
          targetModel,
          thinkingLevel
        );
        const combinedSystem = [
          METIS_SYSTEM_PROMPT,
          memoryContext,
          systemInstruction?.trim()
            ? `\n\nUser persona/instructions:\n${systemInstruction.trim()}`
            : "",
        ]
          .filter(Boolean)
          .join("");

        const cfg: Record<string, unknown> = {
          systemInstruction: combinedSystem,
        };
        if (resolvedThinking) {
          cfg.thinkingConfig = { thinkingLevel: resolvedThinking };
        }
        const activeTools: Array<Record<string, unknown>> = [];
        if (allowSearch) activeTools.push({ googleSearch: {} });
        if (allowUrl) activeTools.push({ urlContext: {} });
        if (activeTools.length > 0) {
          cfg.tools = activeTools;
        }
        return cfg;
      };

      const candidateModels = buildTextCandidateList(model);
      const attempts: Array<{
        candidate: string;
        allowSearch: boolean;
        allowUrl: boolean;
      }> = [];
      for (const candidate of candidateModels) {
        attempts.push({
          candidate,
          allowSearch: Boolean(useSearch),
          allowUrl: Boolean(useUrlContext),
        });
      }
      if (useSearch || useUrlContext) {
        attempts.push({
          candidate: "gemini-3.1-flash-lite",
          allowSearch: false,
          allowUrl: false,
        });
      }

      const sourcesMap = new Map<string, { title: string; uri: string }>();
      let usedModel = model;
      let streamedSuccessfully = false;
      let lastStreamErr: unknown;

      for (const attempt of attempts) {
        let yieldedAnyChunk = false;
        try {
          await withRetry(async () => {
            const stream = await ai.models.generateContentStream({
              model: attempt.candidate,
              contents,
              config: buildConfigForModel(
                attempt.candidate,
                attempt.allowSearch,
                attempt.allowUrl
              ),
            });

            for await (const chunk of stream) {
              if (chunk.text) {
                yieldedAnyChunk = true;
                sendEvent({ type: "chunk", text: chunk.text });
              }
              const groundingChunks =
                chunk.candidates?.[0]?.groundingMetadata?.groundingChunks;
              if (Array.isArray(groundingChunks)) {
                for (const gc of groundingChunks) {
                  const web = (gc as { web?: { uri?: string; title?: string } })
                    .web;
                  if (web?.uri && !sourcesMap.has(web.uri)) {
                    sourcesMap.set(web.uri, {
                      title: web.title || web.uri,
                      uri: web.uri,
                    });
                  }
                }
              }
            }
          });
          usedModel = attempt.candidate;
          streamedSuccessfully = true;
          break;
        } catch (err) {
          lastStreamErr = err;
          if (!yieldedAnyChunk && isFailoverError(err)) {
            continue;
          }
          throw err;
        }
      }

      if (!streamedSuccessfully && lastStreamErr) {
        throw lastStreamErr;
      }

      if (sourcesMap.size > 0) {
        sendEvent({
          type: "grounding",
          sources: Array.from(sourcesMap.values()),
        });
      }

      sendEvent({ type: "done", model: usedModel });
      res.end();
    } catch (err) {
      const formatted = formatGeminiError(err);
      sendEvent({
        type: "error",
        message: formatted.message,
        status: formatted.status,
        needsPaidKey: formatted.needsPaidKey,
      });
      res.end();
    }
  });

  // 2. Multimodal Analyzer (Image, Audio, Video, PDF, Text/Code)
  router.post("/analyze", upload.single("file"), async (req, res) => {
    const uploadedPath = req.file?.path;
    try {
      ensureApiKey();
      const prompt = String(req.body?.prompt || "").trim();
      const mode = String(req.body?.mode || "deep");
      const requestedModel = String(req.body?.model || "gemini-3.1-flash-lite");
      const model = resolveFreeTextModel(requestedModel);

      const modeInstructions: Record<string, string> = {
        deep: "Provide a comprehensive, well-structured multimodal breakdown covering primary subjects, subtle details, context, mood/tone, and actionable takeaways.",
        extract:
          "Extract all structured facts, text/OCR, entities, metrics, dates, and tabular items cleanly using Markdown tables and bullet lists.",
        creative:
          "Critique the creative craft: composition, lighting, color theory, pacing, sound design, or narrative arc, followed by concrete editing suggestions.",
        technical:
          "Perform a rigorous technical inspection: architecture, code logic, anomalies, measurements, or document structure, flagging issues with exact references.",
        accessibility:
          "Produce concise WCAG-compliant alt text, an extended visual/audio description, and a clean verbatim transcript if speech or visible text is present.",
      };

      const parts: Array<Record<string, unknown>> = [];

      if (req.file) {
        const mimeType = req.file.mimetype || "application/octet-stream";
        const fileSize = req.file.size;

        if (mimeType.startsWith("video/") || fileSize > 14 * 1024 * 1024) {
          const uploaded = await uploadAndWaitForFile(req.file.path, mimeType);
          parts.push({
            fileData: {
              fileUri: uploaded.uri,
              mimeType: uploaded.mimeType || mimeType,
            },
          });
        } else {
          const buf = await fs.promises.readFile(req.file.path);
          parts.push({
            inlineData: {
              mimeType,
              data: buf.toString("base64"),
            },
          });
        }
      } else if (req.body?.textContent) {
        parts.push({
          text: `Source Document:\n\n${String(req.body.textContent)}`,
        });
      }

      if (parts.length === 0) {
        res.status(400).json({
          error: "Please upload a media file or paste source text to analyze.",
        });
        return;
      }

      const combinedPrompt = [
        modeInstructions[mode] || modeInstructions.deep,
        prompt ? `Specific focus from user: ${prompt}` : "",
      ]
        .filter(Boolean)
        .join("\n\n");

      parts.push({ text: combinedPrompt });

      const candidateModels = buildTextCandidateList(model);

      let response;
      let usedModel = model;
      let lastErr: unknown;

      for (const candidate of candidateModels) {
        try {
          response = await withRetry(() =>
            ai.models.generateContent({
              model: candidate,
              contents: { parts },
              config: {
                systemInstruction: METIS_SYSTEM_PROMPT,
              },
            })
          );
          usedModel = candidate;
          break;
        } catch (err) {
          lastErr = err;
          if (isFailoverError(err)) continue;
          throw err;
        }
      }

      if (!response) {
        throw lastErr ?? new Error("Analysis request failed.");
      }

      res.json({
        analysis: response.text || "No analysis output returned.",
        model: usedModel,
        fileName: req.file?.originalname || "Inline Text",
        mimeType: req.file?.mimetype || "text/plain",
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({
        error: formatted.message,
        needsPaidKey: formatted.needsPaidKey,
      });
    } finally {
      await cleanupFile(uploadedPath);
    }
  });

  // 3. Speech Synthesis & Voice Design (Gemini 3.8 TTS via v1beta)
  router.post("/audio/tts", async (req, res) => {
    try {
      ensureApiKey();
      const {
        mode = "single",
        text = "",
        voiceName = "Kore",
        style = "",
        dialogue = [],
        speaker1Name = "Host",
        speaker1Voice = "Puck",
        speaker1Style = "Warm, articulate podcast host",
        speaker2Name = "Guest",
        speaker2Voice = "Kore",
        speaker2Style = "Thoughtful, expressive creative director",
      } = req.body ?? {};

      if (mode === "dialogue") {
        const lines: Array<{ speaker: string; text: string }> = Array.isArray(
          dialogue
        )
          ? dialogue.filter(
              (l: { speaker?: string; text?: string }) =>
                l?.text && l.text.trim().length > 0
            )
          : [];

        if (lines.length === 0) {
          res
            .status(400)
            .json({ error: "Provide at least one dialogue line to synthesize." });
          return;
        }

        const s1 = String(speaker1Name || "Host").trim();
        const s2 = String(speaker2Name || "Guest").trim();
        const v1 = ALLOWED_VOICES.has(speaker1Voice) ? speaker1Voice : "Puck";
        const v2 = ALLOWED_VOICES.has(speaker2Voice) ? speaker2Voice : "Kore";

        const parts = lines.map((line) => {
          const isSecond = line.speaker === s2 || line.speaker === "speaker2";
          const speakerLabel = isSecond ? s2 : s1;
          const speakerStyle = isSecond ? speaker2Style : speaker1Style;
          return {
            text: `${speakerLabel}: ${line.text.trim()}`,
            speechMetadata: {
              speaker: speakerLabel,
              style: speakerStyle || undefined,
            },
          };
        });

        const response = await ttsAi.models.generateContent({
          model: "gemini-3.8-flash-tts",
          contents: [{ role: "user", parts }],
          config: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              multiSpeakerVoiceConfig: {
                speakerVoiceConfigs: [
                  {
                    speaker: s1,
                    voiceConfig: { prebuiltVoiceConfig: { voiceName: v1 } },
                  },
                  {
                    speaker: s2,
                    voiceConfig: { prebuiltVoiceConfig: { voiceName: v2 } },
                  },
                ],
              },
            },
          },
        });

        const base64Audio =
          response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (!base64Audio) {
          throw new Error("No audio data returned by Gemini Speech model.");
        }

        res.json({
          audioBase64: base64Audio,
          mimeType: "audio/wav",
          model: "gemini-3.8-flash-tts",
        });
        return;
      }

      // Single-speaker TTS (uses flash-tts if custom voice design style is rich, else flash-lite-tts)
      const trimmedText = String(text).trim();
      if (!trimmedText) {
        res.status(400).json({ error: "Enter text to convert into speech." });
        return;
      }

      const safeVoice = ALLOWED_VOICES.has(voiceName) ? voiceName : "Kore";
      const model =
        mode === "voice_design"
          ? "gemini-3.8-flash-tts"
          : "gemini-3.8-flash-lite-tts";

      const part: Record<string, unknown> = { text: trimmedText };
      if (style && String(style).trim()) {
        part.speechMetadata = { style: String(style).trim() };
      }

      const response = await ttsAi.models.generateContent({
        model,
        contents: [{ role: "user", parts: [part] }],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: safeVoice },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        throw new Error("No audio data returned by Gemini Speech model.");
      }

      res.json({
        audioBase64: base64Audio,
        mimeType: "audio/wav",
        model,
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({
        error: formatted.message,
        needsPaidKey: formatted.needsPaidKey,
      });
    }
  });

  // 4. Audio Transcription (Gemini 3.5 Transcribe via v1beta)
  router.post("/audio/transcribe", upload.single("audio"), async (req, res) => {
    const uploadedPath = req.file?.path;
    try {
      ensureApiKey();
      const includeTimestamps = req.body?.includeTimestamps === "true";
      const includeSummary = req.body?.includeSummary === "true";

      let mimeType = "audio/webm";
      let base64Audio = "";

      if (req.file) {
        mimeType = req.file.mimetype || "audio/mp3";
        const buf = await fs.promises.readFile(req.file.path);
        base64Audio = buf.toString("base64");
      } else if (req.body?.audioBase64) {
        mimeType = String(req.body.mimeType || "audio/webm");
        base64Audio = String(req.body.audioBase64);
      }

      if (!base64Audio) {
        res
          .status(400)
          .json({ error: "Upload or record an audio clip to transcribe." });
        return;
      }

      const promptParts = ["Transcribe this audio accurately."];
      if (includeTimestamps) {
        promptParts.push("Include timestamps and speaker labels where detectable.");
      }
      if (includeSummary) {
        promptParts.push(
          "After the verbatim transcript, add a brief 3-bullet summary."
        );
      }

      let transcriptText = "";
      let usedModel = "gemini-3.5-transcribe";
      try {
        const response = await withRetry(() =>
          ttsAi.models.generateContent({
            model: "gemini-3.5-transcribe",
            contents: {
              parts: [
                { inlineData: { mimeType, data: base64Audio } },
                { text: promptParts.join(" ") },
              ],
            },
          })
        );
        transcriptText = response.text || "";
      } catch (primaryErr) {
        if (!isFailoverError(primaryErr)) throw primaryErr;
        const fallbackResp = await withRetry(() =>
          ai.models.generateContent({
            model: "gemini-3.1-flash-lite",
            contents: {
              parts: [
                { inlineData: { mimeType, data: base64Audio } },
                { text: promptParts.join(" ") },
              ],
            },
          })
        );
        transcriptText = fallbackResp.text || "";
        usedModel = "gemini-3.1-flash-lite";
      }

      res.json({
        transcript: transcriptText,
        model: usedModel,
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({
        error: formatted.message,
        needsPaidKey: formatted.needsPaidKey,
      });
    } finally {
      await cleanupFile(uploadedPath);
    }
  });

  // 5. AI Music Composition + Real Stereo WAV Synthesis (100% Free-Tier)
  router.post("/audio/music", async (req, res) => {
    try {
      ensureApiKey();
      const {
        prompt = "",
        model: requestedLength = "lyria-3-clip-preview",
        referenceImage,
      } = req.body ?? {};

      const trimmedPrompt = String(prompt).trim();
      if (!trimmedPrompt) {
        res.status(400).json({ error: "Describe the music track to compose." });
        return;
      }

      const targetBars = requestedLength === "lyria-3-pro-preview" ? 12 : 8;
      const parts: Array<Record<string, unknown>> = [];
      if (referenceImage?.data && referenceImage?.mimeType) {
        parts.push({
          inlineData: {
            data: String(referenceImage.data),
            mimeType: String(referenceImage.mimeType),
          },
        });
      }
      parts.push({
        text: [
          `Compose an original, rich musical arrangement for this brief: "${trimmedPrompt}".`,
          `Design a ${targetBars}-bar progression in 4/4 time with tasteful harmony, memorable lead melody, deep bassline, and fitting rhythm.`,
          `Use valid MIDI note numbers (bass 33-52, chords 48-72, melody 60-84).`,
          `Also write evocative short lyrics or instrumental liner notes describing the track.`,
        ].join("\n"),
      });

      let response;
      let lastErr: unknown;
      for (const candidate of ["gemini-3.1-flash-lite", "gemini-4-hydrogen"]) {
        try {
          response = await withRetry(() =>
            ai.models.generateContent({
              model: candidate,
              contents: { parts },
              config: {
                responseMimeType: "application/json",
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    bpm: { type: Type.INTEGER },
                    bars: { type: Type.INTEGER },
                    timbre: {
                      type: Type.STRING,
                      description:
                        "One of: warm_pad, electric_piano, cinematic_strings, ambient_bell, lofi_keys, synth_lead",
                    },
                    drumStyle: {
                      type: Type.STRING,
                      description:
                        "One of: none, soft_lofi, electronic, cinematic_pulse",
                    },
                    chords: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          midiNotes: {
                            type: Type.ARRAY,
                            items: { type: Type.INTEGER },
                          },
                          beat: { type: Type.NUMBER },
                          duration: { type: Type.NUMBER },
                        },
                        required: ["midiNotes", "beat", "duration"],
                      },
                    },
                    melody: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          midi: { type: Type.INTEGER },
                          beat: { type: Type.NUMBER },
                          duration: { type: Type.NUMBER },
                          velocity: { type: Type.NUMBER },
                        },
                        required: ["midi", "beat", "duration"],
                      },
                    },
                    bass: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          midi: { type: Type.INTEGER },
                          beat: { type: Type.NUMBER },
                          duration: { type: Type.NUMBER },
                          velocity: { type: Type.NUMBER },
                        },
                        required: ["midi", "beat", "duration"],
                      },
                    },
                    lyrics: { type: Type.STRING },
                  },
                  required: [
                    "title",
                    "bpm",
                    "bars",
                    "timbre",
                    "drumStyle",
                    "chords",
                    "melody",
                    "bass",
                    "lyrics",
                  ],
                },
              },
            })
          );
          break;
        } catch (err) {
          lastErr = err;
          if (isFailoverError(err)) continue;
          throw err;
        }
      }

      if (!response) {
        throw lastErr ?? new Error("Unable to compose track.");
      }

      const parsed = JSON.parse((response.text || "{}").trim()) as AiMusicScore;
      parsed.bars = targetBars;
      const audioBase64 = synthesizeScoreToWavBase64(parsed);

      const notesHeader = `${parsed.title || "Original Composition"} · ${parsed.bpm || 96} BPM · ${(parsed.timbre || "warm_pad").replace(/_/g, " ")}`;
      const lyrics = [notesHeader, parsed.lyrics || ""].filter(Boolean).join("\n\n");

      res.json({
        audioBase64,
        mimeType: "audio/wav",
        lyrics,
        model: "metis-composer",
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({
        error: formatted.message,
        needsPaidKey: formatted.needsPaidKey,
      });
    }
  });

  // 6. Image Generation & AI Photo Editing (100% Free-Tier via Multimodal Vision + Bespoke SVG Art Engine)
  router.post("/image/generate", async (req, res) => {
    try {
      ensureApiKey();
      const {
        prompt = "",
        aspectRatio = "16:9",
        sourceImage,
      } = req.body ?? {};

      const trimmedPrompt = String(prompt).trim();
      if (!trimmedPrompt) {
        res
          .status(400)
          .json({ error: "Enter a prompt to generate or edit an image." });
        return;
      }

      const { width, height } = getAspectDimensions(String(aspectRatio || "16:9"));

      // AI Image Edit Mode: analyze real source image and produce AI-directed grade + transparent SVG art overlay
      if (sourceImage?.data && sourceImage?.mimeType) {
        let editResp;
        let lastErr: unknown;
        for (const candidate of ["gemini-3.1-flash-lite", "gemini-4-hydrogen"]) {
          try {
            editResp = await withRetry(() =>
              ai.models.generateContent({
                model: candidate,
                contents: {
                  parts: [
                    {
                      inlineData: {
                        data: String(sourceImage.data),
                        mimeType: String(sourceImage.mimeType),
                      },
                    },
                    {
                      text: [
                        `You are Metis Vision Photo Editor. Inspect this source image and apply the user's edit instruction: "${trimmedPrompt}".`,
                        `Return a precise color-grade recipe AND a transparent SVG artistic/lighting overlay (viewBox="0 0 ${width} ${height}", NO opaque background rect) that realizes atmospheric lighting, mist, sunbeams, snow, rain, glow, color casts, or illustrated accents directly over the image.`,
                        `Keep filter ranges natural: brightness 65-145, contrast 70-155, saturate 0-185, sepia 0-80, grayscale 0-100, hueRotate -180 to 180, vignette 0-0.8, tintOpacity 0-0.45.`,
                      ].join("\n"),
                    },
                  ],
                },
                config: {
                  responseMimeType: "application/json",
                  responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                      caption: { type: Type.STRING },
                      filter: {
                        type: Type.OBJECT,
                        properties: {
                          brightness: { type: Type.NUMBER },
                          contrast: { type: Type.NUMBER },
                          saturate: { type: Type.NUMBER },
                          sepia: { type: Type.NUMBER },
                          grayscale: { type: Type.NUMBER },
                          hueRotate: { type: Type.NUMBER },
                          vignette: { type: Type.NUMBER },
                          tintColor: { type: Type.STRING },
                          tintOpacity: { type: Type.NUMBER },
                        },
                        required: [
                          "brightness",
                          "contrast",
                          "saturate",
                          "sepia",
                          "grayscale",
                          "hueRotate",
                          "vignette",
                          "tintColor",
                          "tintOpacity",
                        ],
                      },
                      overlaySvg: {
                        type: Type.STRING,
                        description:
                          "Valid transparent <svg> overlay with lighting/atmospheric/artistic layers (no opaque full background).",
                      },
                    },
                    required: ["caption", "filter", "overlaySvg"],
                  },
                },
              })
            );
            break;
          } catch (err) {
            lastErr = err;
            if (isFailoverError(err)) continue;
            throw err;
          }
        }

        if (!editResp) {
          throw lastErr ?? new Error("Unable to process image edit.");
        }

        const parsed = JSON.parse((editResp.text || "{}").trim()) as {
          caption?: string;
          filter?: Record<string, number | string>;
          overlaySvg?: string;
        };

        const cleanOverlay = parsed.overlaySvg
          ? sanitizeSvgMarkup(parsed.overlaySvg, width, height)
          : "";

        res.json({
          editRecipe: {
            filter: parsed.filter || {
              brightness: 105,
              contrast: 108,
              saturate: 110,
              sepia: 0,
              grayscale: 0,
              hueRotate: 0,
              vignette: 0.2,
              tintColor: "#E5A93B",
              tintOpacity: 0.08,
            },
            overlaySvgBase64: cleanOverlay
              ? Buffer.from(cleanOverlay, "utf8").toString("base64")
              : "",
          },
          caption: parsed.caption || "Applied AI-directed lighting, tone, and visual edits.",
          model: "metis-vision",
        });
        return;
      }

      // Text-to-Image Mode: generate rich, museum-grade multi-layered bespoke SVG artwork
      let genResp;
      let lastErr: unknown;
      for (const candidate of ["gemini-3.1-flash-lite", "gemini-4-hydrogen"]) {
        try {
          genResp = await withRetry(() =>
            ai.models.generateContent({
              model: candidate,
              contents: [
                `You are Metis Vision, a master digital illustrator, architectural renderer, and editorial art director.`,
                `Create a stunning, gallery-grade, highly detailed standalone SVG artwork for this prompt: "${trimmedPrompt}".`,
                `Canvas dimensions: viewBox="0 0 ${width} ${height}" width="${width}" height="${height}".`,
                `Visual quality requirements:`,
                `- Rich <defs> with multi-stop linearGradient, radialGradient, and soft Gaussian blur glow filters.`,
                `- Full-bleed atmospheric background, distinct midground, detailed focal hero subject with layered shading/highlights/reflections, and foreground depth cues.`,
                `- Use clean curves (<path>, <ellipse>, <polygon>, <circle>, <rect>) and refined color harmony—no ugly crude stick figures or empty flat canvases.`,
                `- Do NOT include any <script>, external image URLs, or text watermarks.`,
              ].join("\n"),
              config: {
                responseMimeType: "application/json",
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    caption: {
                      type: Type.STRING,
                      description: "1-sentence artistic description of the rendered scene.",
                    },
                    svg: {
                      type: Type.STRING,
                      description: `Complete standalone <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">...</svg> artwork.`,
                    },
                  },
                  required: ["caption", "svg"],
                },
              },
            })
          );
          break;
        } catch (err) {
          lastErr = err;
          if (isFailoverError(err)) continue;
          throw err;
        }
      }

      if (!genResp) {
        throw lastErr ?? new Error("Unable to render image.");
      }

      const parsed = JSON.parse((genResp.text || "{}").trim()) as {
        caption?: string;
        svg?: string;
      };

      const cleanSvg = sanitizeSvgMarkup(parsed.svg || "", width, height);
      const imageBase64 = Buffer.from(cleanSvg, "utf8").toString("base64");

      res.json({
        imageBase64,
        mimeType: "image/svg+xml",
        caption: parsed.caption || "",
        model: "metis-vision",
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({
        error: formatted.message,
        needsPaidKey: formatted.needsPaidKey,
      });
    }
  });

  // 7. Video Generation, Storyboard Animate, Edit & Extend (100% Free-Tier AI Film Director Blueprint)
  router.post(
    "/video/generate",
    upload.fields([
      { name: "video", maxCount: 1 },
      { name: "referenceImages", maxCount: 6 },
    ]),
    async (req, res) => {
      const filesMap = (req.files || {}) as Record<
        string,
        Express.Multer.File[]
      >;
      const tempPaths: string[] = [];

      try {
        ensureApiKey();
        const prompt = String(req.body?.prompt || "").trim();
        const mode = String(req.body?.mode || "text").trim();
        const aspectRatio = String(req.body?.aspectRatio || "16:9") === "9:16"
          ? "9:16"
          : "16:9";
        const rawDurationSec = Number(
          String(req.body?.duration || "6s").replace(/[^0-9]/g, "")
        );
        const totalDurationSec = Math.min(
          15,
          Math.max(3, Number.isFinite(rawDurationSec) ? rawDurationSec : 6)
        );
        const resolution = String(req.body?.resolution || "720p");

        if (!prompt) {
          res.status(400).json({ error: "Enter a prompt for video generation." });
          return;
        }

        const videoFiles = filesMap.video || [];
        const refImages = filesMap.referenceImages || [];
        for (const f of [...videoFiles, ...refImages]) {
          tempPaths.push(f.path);
        }

        const { width, height } = getAspectDimensions(aspectRatio);
        const refDataUrls: string[] = [];
        const parts: Array<Record<string, unknown>> = [];

        for (const imgFile of refImages) {
          const buf = await fs.promises.readFile(imgFile.path);
          const mime = imgFile.mimetype || "image/png";
          const b64 = buf.toString("base64");
          refDataUrls.push(`data:${mime};base64,${b64}`);
          parts.push({
            inlineData: {
              mimeType: mime,
              data: b64,
            },
          });
        }

        const sceneCount = totalDurationSec <= 5 ? 2 : totalDurationSec <= 9 ? 3 : 4;
        const perSceneSec = Number((totalDurationSec / sceneCount).toFixed(2));

        parts.push({
          text: [
            `You are Metis Cinema Director. Direct a cohesive ${totalDurationSec}-second (${aspectRatio}) animated video sequence in "${mode}" mode for: "${prompt}".`,
            `Break it into exactly ${sceneCount} chronological scenes (~${perSceneSec}s each) that flow seamlessly with cinema camera motion.`,
            refDataUrls.length > 0
              ? `The user uploaded ${refDataUrls.length} reference image(s) (indexed 0 to ${refDataUrls.length - 1}). Set referenceImageIndex (0..${refDataUrls.length - 1}) on scenes to animate those images with smooth camera moves, atmospheric particles, and color grading; leave svg empty when using a reference image.`
              : `No reference images were uploaded. For EACH scene, craft a rich, atmospheric, full-bleed SVG frame (viewBox="0 0 ${width} ${height}", multi-stop gradients, lighting, detailed silhouettes/subjects, depth layers) that evolves visually across the sequence so the camera pan/zoom and particle overlay bring the scene alive. Set referenceImageIndex to -1.`,
            `Use subtle realistic camera values: zoomStart/zoomEnd between 1.0 and 1.22, panXStart/panXEnd/panYStart/panYEnd between -0.07 and 0.07.`,
          ].join("\n"),
        });

        let dirResp;
        let lastErr: unknown;
        for (const candidate of ["gemini-3.1-flash-lite", "gemini-4-hydrogen"]) {
          try {
            dirResp = await withRetry(() =>
              ai.models.generateContent({
                model: candidate,
                contents: { parts },
                config: {
                  responseMimeType: "application/json",
                  responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      colorGrade: {
                        type: Type.STRING,
                        description:
                          "Valid CSS filter string like 'contrast(108%) saturate(112%) brightness(102%)'",
                      },
                      scenes: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            durationSec: { type: Type.NUMBER },
                            caption: { type: Type.STRING },
                            referenceImageIndex: { type: Type.INTEGER },
                            svg: { type: Type.STRING },
                            particleEffect: {
                              type: Type.STRING,
                              description:
                                "One of: none, mist, embers, rain, snow, bokeh, stars",
                            },
                            lightingTint: {
                              type: Type.STRING,
                              description: "Hex color like #E5A93B or #38BDF8",
                            },
                            zoomStart: { type: Type.NUMBER },
                            zoomEnd: { type: Type.NUMBER },
                            panXStart: { type: Type.NUMBER },
                            panXEnd: { type: Type.NUMBER },
                            panYStart: { type: Type.NUMBER },
                            panYEnd: { type: Type.NUMBER },
                          },
                          required: [
                            "durationSec",
                            "caption",
                            "referenceImageIndex",
                            "svg",
                            "particleEffect",
                            "lightingTint",
                            "zoomStart",
                            "zoomEnd",
                            "panXStart",
                            "panXEnd",
                            "panYStart",
                            "panYEnd",
                          ],
                        },
                      },
                    },
                    required: ["title", "colorGrade", "scenes"],
                  },
                },
              })
            );
            break;
          } catch (err) {
            lastErr = err;
            if (isFailoverError(err)) continue;
            throw err;
          }
        }

        if (!dirResp) {
          throw lastErr ?? new Error("Unable to direct video storyboard.");
        }

        const parsed = JSON.parse((dirResp.text || "{}").trim()) as {
          title?: string;
          colorGrade?: string;
          scenes?: Array<{
            durationSec?: number;
            caption?: string;
            referenceImageIndex?: number;
            svg?: string;
            particleEffect?: string;
            lightingTint?: string;
            zoomStart?: number;
            zoomEnd?: number;
            panXStart?: number;
            panXEnd?: number;
            panYStart?: number;
            panYEnd?: number;
          }>;
        };

        const rawScenes = Array.isArray(parsed.scenes) ? parsed.scenes : [];
        const normalizedScenes = rawScenes.slice(0, 6).map((sc, idx) => {
          const refIdx =
            typeof sc.referenceImageIndex === "number" &&
            sc.referenceImageIndex >= 0 &&
            sc.referenceImageIndex < refDataUrls.length
              ? sc.referenceImageIndex
              : refDataUrls.length > 0
                ? idx % refDataUrls.length
                : -1;

          const imageDataUrl =
            refIdx >= 0
              ? refDataUrls[refIdx]
              : `data:image/svg+xml;base64,${Buffer.from(
                  sanitizeSvgMarkup(sc.svg || "", width, height),
                  "utf8"
                ).toString("base64")}`;

          return {
            durationSec: Math.max(1.5, Math.min(6, Number(sc.durationSec) || perSceneSec)),
            caption: String(sc.caption || "").slice(0, 120),
            imageDataUrl,
            particleEffect: [
              "none",
              "mist",
              "embers",
              "rain",
              "snow",
              "bokeh",
              "stars",
            ].includes(String(sc.particleEffect || "none"))
              ? String(sc.particleEffect)
              : "bokeh",
            lightingTint: /^#[0-9a-fA-F]{6}$/.test(String(sc.lightingTint || ""))
              ? String(sc.lightingTint)
              : "#E5A93B",
            zoomStart: Math.max(1.0, Math.min(1.25, Number(sc.zoomStart) || 1.02)),
            zoomEnd: Math.max(1.0, Math.min(1.28, Number(sc.zoomEnd) || 1.14)),
            panXStart: Math.max(-0.08, Math.min(0.08, Number(sc.panXStart) || -0.02)),
            panXEnd: Math.max(-0.08, Math.min(0.08, Number(sc.panXEnd) || 0.02)),
            panYStart: Math.max(-0.08, Math.min(0.08, Number(sc.panYStart) || 0)),
            panYEnd: Math.max(-0.08, Math.min(0.08, Number(sc.panYEnd) || 0)),
          };
        });

        if (normalizedScenes.length === 0) {
          throw new Error("Video director returned no scenes for this prompt.");
        }

        res.json({
          status: "completed",
          blueprint: {
            title: parsed.title || prompt.slice(0, 60),
            aspectRatio,
            resolution,
            totalDurationSec,
            colorGrade: parsed.colorGrade || "contrast(106%) saturate(108%)",
            scenes: normalizedScenes,
          },
          interactionId: crypto.randomUUID(),
          model: "metis-cinema",
        });
      } catch (err) {
        const formatted = formatGeminiError(err);
        res.status(formatted.status).json({
          error: formatted.message,
          needsPaidKey: formatted.needsPaidKey,
        });
      } finally {
        await Promise.all(tempPaths.map((p) => cleanupFile(p)));
      }
    }
  );

  // 8. Autonomous Self-Learning Agent Run (SSE Multi-Step Tool Loop + Hybrid Search + Post-Run Reflection)
  router.post("/agent/run", async (req, res) => {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    const sendEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      ensureApiKey();
      const {
        goal = "",
        memories = [],
        model: requestedModel = "gemini-3.1-flash-lite",
        useSearch = false,
        autoLearn = true,
      } = req.body ?? {};

      const trimmedGoal = String(goal).trim();
      if (!trimmedGoal) {
        sendEvent({ type: "error", message: "Please provide a goal for the agent." });
        res.end();
        return;
      }

      const primaryModel = resolveFreeTextModel(requestedModel);

      const memoryPool: Array<{
        id: string;
        category: string;
        content: string;
      }> = Array.isArray(memories)
        ? memories
            .filter(
              (m: IncomingMemory) =>
                typeof m?.content === "string" && m.content.trim().length > 0
            )
            .map((m: IncomingMemory, i: number) => ({
              id: m.id || `mem-${i}`,
              category: m.category || "fact",
              content: m.content!.trim(),
            }))
        : [];

      const systemInstruction = `${AGENT_SYSTEM_PROMPT}${formatMemoryBlock(memoryPool)}`;

      let searchActive = Boolean(useSearch);
      const buildAgentTools = (enableSearch: boolean) => {
        const t: Array<Record<string, unknown>> = [];
        if (enableSearch) t.push({ googleSearch: {} });
        t.push({ functionDeclarations: AGENT_TOOL_DECLARATIONS });
        return t;
      };

      const conversation: Array<Record<string, unknown>> = [
        {
          role: "user",
          parts: [{ text: trimmedGoal }],
        },
      ];

      const sourcesMap = new Map<string, { title: string; uri: string }>();
      const traceSummary: string[] = [];
      let finalText = "";
      let activeModel = primaryModel;
      const maxTurns = 6;

      for (let turn = 0; turn < maxTurns; turn += 1) {
        const candidatesToTry = buildTextCandidateList(activeModel);
        const turnAttempts: Array<{ candidate: string; enableSearch: boolean }> =
          candidatesToTry.map((candidate) => ({
            candidate,
            enableSearch: searchActive,
          }));
        if (searchActive) {
          turnAttempts.push({
            candidate: "gemini-3.1-flash-lite",
            enableSearch: false,
          });
        }

        let response;
        let lastTurnErr: unknown;
        for (const attempt of turnAttempts) {
          try {
            response = await withRetry(() =>
              ai.models.generateContent({
                model: attempt.candidate,
                contents: conversation as Parameters<
                  typeof ai.models.generateContent
                >[0]["contents"],
                config: {
                  systemInstruction,
                  tools: buildAgentTools(attempt.enableSearch),
                  ...(attempt.enableSearch
                    ? { toolConfig: { includeServerSideToolInvocations: true } }
                    : {}),
                },
              })
            );
            activeModel = attempt.candidate;
            if (searchActive && !attempt.enableSearch) {
              searchActive = false;
            }
            break;
          } catch (err) {
            lastTurnErr = err;
            if (isFailoverError(err)) continue;
            throw err;
          }
        }

        if (!response) {
          throw lastTurnErr ?? new Error("Agent turn failed.");
        }

        // Collect grounding citations if Google Search ran server-side
        const groundingChunks =
          response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (Array.isArray(groundingChunks)) {
          for (const gc of groundingChunks) {
            const web = (gc as { web?: { uri?: string; title?: string } }).web;
            if (web?.uri && !sourcesMap.has(web.uri)) {
              sourcesMap.set(web.uri, {
                title: web.title || web.uri,
                uri: web.uri,
              });
            }
          }
        }

        const modelContent = response.candidates?.[0]?.content;
        const functionCalls = response.functionCalls;

        if (!functionCalls || functionCalls.length === 0) {
          finalText = response.text || "";
          break;
        }

        if (modelContent) {
          conversation.push(modelContent as Record<string, unknown>);
        }

        const functionResponseParts: Array<Record<string, unknown>> = [];

        for (const call of functionCalls) {
          const name = call.name || "unknown_tool";
          const args = (call.args || {}) as Record<string, unknown>;
          let toolResult: Record<string, unknown> = { ok: true };

          if (name === "plan_subtasks") {
            const rawTasks = Array.isArray(args.tasks) ? args.tasks : [];
            const tasks = rawTasks
              .map((t: Record<string, unknown>, idx: number) => ({
                id: String(t?.id || `t${idx + 1}`),
                title: String(t?.title || "Subtask").slice(0, 140),
                status:
                  t?.status === "done" || t?.status === "in_progress"
                    ? t.status
                    : "pending",
              }))
              .slice(0, 8);

            sendEvent({ type: "plan", tasks });
            sendEvent({
              type: "step",
              step: {
                id: crypto.randomUUID(),
                kind: "plan",
                title: `Updated execution plan (${tasks.length} steps)`,
                toolName: name,
                detail: tasks.map((t) => `${t.status}: ${t.title}`).join(" · "),
                timestamp: Date.now(),
              },
            });
            traceSummary.push(`Planned ${tasks.length} subtasks.`);
            toolResult = { updatedCount: tasks.length, tasks };
          } else if (name === "recall_memory") {
            const query = String(args.query || "").toLowerCase();
            const cat = args.category ? String(args.category).toLowerCase() : "";
            const words = query.split(/\s+/).filter((w) => w.length > 2);

            const matched = memoryPool.filter((m) => {
              if (cat && m.category.toLowerCase() !== cat) return false;
              if (words.length === 0) return true;
              const hay = `${m.category} ${m.content}`.toLowerCase();
              return words.some((w) => hay.includes(w));
            });

            const results = (matched.length > 0 ? matched : memoryPool).slice(
              0,
              8
            );
            sendEvent({
              type: "step",
              step: {
                id: crypto.randomUUID(),
                kind: "memory",
                title: `Recalled ${results.length} memory ${results.length === 1 ? "item" : "items"}`,
                toolName: name,
                detail: `Query: "${String(args.query || "")}"`,
                result:
                  results.length > 0
                    ? results.map((r) => `[${r.category}] ${r.content}`).join("\n")
                    : "No prior memories stored yet.",
                timestamp: Date.now(),
              },
            });
            traceSummary.push(`Recalled ${results.length} memories for "${query}".`);
            toolResult = { count: results.length, memories: results };
          } else if (name === "save_memory") {
            const rawCat = String(args.category || "fact").toLowerCase();
            const category = ["preference", "playbook", "fact", "reflection"].includes(
              rawCat
            )
              ? rawCat
              : "fact";
            const content = String(args.content || "").trim().slice(0, 220);

            if (content) {
              memoryPool.push({
                id: crypto.randomUUID(),
                category,
                content,
              });
              sendEvent({
                type: "memory_saved",
                memory: { category, content, source: "agent-tool" },
              });
              sendEvent({
                type: "step",
                step: {
                  id: crypto.randomUUID(),
                  kind: "memory",
                  title: `Stored new ${category} in Memory Vault`,
                  toolName: name,
                  detail: content,
                  timestamp: Date.now(),
                },
              });
              traceSummary.push(`Saved memory [${category}]: ${content}`);
              toolResult = { saved: true, category, content };
            } else {
              toolResult = { saved: false, reason: "Empty memory content." };
            }
          } else if (name === "run_calculation") {
            const label = String(args.label || "Calculation");
            const expression = String(args.expression || "");
            try {
              const value = safeEvaluateMath(expression);
              const rounded = Number(value.toFixed(6));
              sendEvent({
                type: "step",
                step: {
                  id: crypto.randomUUID(),
                  kind: "tool",
                  title: `Computed ${label}`,
                  toolName: name,
                  detail: expression,
                  result: String(rounded),
                  timestamp: Date.now(),
                },
              });
              traceSummary.push(`Calculated ${label}: ${expression} = ${rounded}`);
              toolResult = { label, expression, result: rounded };
            } catch (calcErr) {
              const errMsg =
                calcErr instanceof Error ? calcErr.message : "Invalid math expression";
              sendEvent({
                type: "step",
                step: {
                  id: crypto.randomUUID(),
                  kind: "tool",
                  title: `Calculation error for ${label}`,
                  toolName: name,
                  detail: expression,
                  result: errMsg,
                  timestamp: Date.now(),
                },
              });
              toolResult = { error: errMsg };
            }
          } else if (name === "synthesize_media_brief") {
            const rawStudio = String(args.studio || "image").toLowerCase();
            const studio =
              rawStudio === "video" || rawStudio === "audio"
                ? rawStudio
                : "image";
            const title = String(args.title || "Creative Brief").slice(0, 100);
            const promptText = String(args.prompt || "").trim();

            if (promptText) {
              sendEvent({
                type: "handoff",
                handoff: { studio, title, prompt: promptText },
              });
              sendEvent({
                type: "step",
                step: {
                  id: crypto.randomUUID(),
                  kind: "tool",
                  title: `Prepared ${studio} studio handoff: ${title}`,
                  toolName: name,
                  detail: promptText.slice(0, 180),
                  timestamp: Date.now(),
                },
              });
              traceSummary.push(`Created ${studio} studio handoff "${title}".`);
              toolResult = { ready: true, studio, title };
            }
          } else {
            toolResult = { error: `Unknown tool: ${name}` };
          }

          functionResponseParts.push({
            functionResponse: {
              id: call.id,
              name,
              response: toolResult,
            },
          });
        }

        conversation.push({
          role: "user",
          parts: functionResponseParts,
        });

        // If this was the final allowed tool turn, ask for a crisp synthesis
        if (turn === maxTurns - 1 && !finalText) {
          const finalResp = await withRetry(() =>
            ai.models.generateContent({
              model: activeModel,
              contents: [
                ...conversation,
                {
                  role: "user",
                  parts: [
                    {
                      text: "Provide the complete, final executive deliverable synthesizing all findings above.",
                    },
                  ],
                },
              ] as Parameters<typeof ai.models.generateContent>[0]["contents"],
              config: { systemInstruction },
            })
          );
          finalText = finalResp.text || "";
        }
      }

      if (sourcesMap.size > 0) {
        sendEvent({
          type: "grounding",
          sources: Array.from(sourcesMap.values()),
        });
      }

      sendEvent({ type: "final", text: finalText });

      // Post-run autonomous self-reflection & memory consolidation
      if (autoLearn && finalText.trim().length > 0) {
        try {
          const reflectionResp = await withRetry(() =>
            ai.models.generateContent({
              model: activeModel,
              contents: [
                "Review this completed autonomous agent run and perform self-reflection.",
                `Goal: ${trimmedGoal}`,
                `Execution Trace: ${traceSummary.join(" | ") || "Direct synthesis"}`,
                `Final Deliverable (excerpt): ${finalText.slice(0, 1800)}`,
                `Existing Memories:\n${memoryPool.map((m) => `- [${m.category}] ${m.content}`).join("\n") || "None"}`,
                "Return a concise 1-2 sentence reflectionSummary on what strategy worked best, and 1-2 NEW durable, non-duplicate memories (preferences, playbooks, or facts) worth keeping for future tasks.",
              ].join("\n\n"),
              config: {
                responseMimeType: "application/json",
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    reflectionSummary: {
                      type: Type.STRING,
                      description:
                        "1-2 sentence self-critique of execution quality and approach.",
                    },
                    learnedMemories: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          category: {
                            type: Type.STRING,
                            description:
                              "One of: preference, playbook, fact, reflection",
                          },
                          content: {
                            type: Type.STRING,
                            description: "Concise reusable lesson under 180 chars",
                          },
                        },
                        required: ["category", "content"],
                      },
                    },
                  },
                  required: ["reflectionSummary", "learnedMemories"],
                },
              },
            })
          );

          const parsed = JSON.parse((reflectionResp.text || "{}").trim()) as {
            reflectionSummary?: string;
            learnedMemories?: Array<{ category?: string; content?: string }>;
          };

          const cleanLearned = (parsed.learnedMemories || [])
            .filter((item) => item?.content && item.content.trim().length > 0)
            .slice(0, 2)
            .map((item) => {
              const cat = String(item.category || "reflection").toLowerCase();
              return {
                category: [
                  "preference",
                  "playbook",
                  "fact",
                  "reflection",
                ].includes(cat)
                  ? cat
                  : "reflection",
                content: item.content!.trim().slice(0, 200),
              };
            });

          sendEvent({
            type: "reflection",
            reflectionSummary:
              parsed.reflectionSummary ||
              "Completed goal and evaluated execution strategy.",
            learnedMemories: cleanLearned,
          });
        } catch {
          // Self-reflection is non-blocking; main deliverable already succeeded
        }
      }

      sendEvent({ type: "done" });
      res.end();
    } catch (err) {
      const formatted = formatGeminiError(err);
      sendEvent({
        type: "error",
        message: formatted.message,
        status: formatted.status,
        needsPaidKey: formatted.needsPaidKey,
      });
      res.end();
    }
  });

  // 9. Interactive User Feedback → Permanent Self-Learning Consolidation
  router.post("/agent/reflect", async (req, res) => {
    try {
      ensureApiKey();
      const {
        goalOrPrompt = "",
        assistantOutput = "",
        userFeedback = "",
        existingMemories = [],
      } = req.body ?? {};

      const feedback = String(userFeedback).trim();
      if (!feedback) {
        res.status(400).json({ error: "Enter feedback or a rule to teach Metis." });
        return;
      }

      const existingList = Array.isArray(existingMemories)
        ? (existingMemories as IncomingMemory[])
            .map((m) => `- [${m.category}] ${m.content}`)
            .join("\n")
        : "";

      const candidates = ["gemini-3.1-flash-lite", "gemini-4-hydrogen"];
      let response;
      let lastErr: unknown;

      for (const candidate of candidates) {
        try {
          response = await withRetry(() =>
            ai.models.generateContent({
              model: candidate,
              contents: [
                "A user gave feedback to teach Metis how to improve future responses and autonomous runs.",
                `Original Task / Prompt: ${String(goalOrPrompt).slice(0, 800)}`,
                `Previous Output Excerpt: ${String(assistantOutput).slice(0, 900)}`,
                `User Feedback / Teaching: ${feedback}`,
                `Existing Memories:\n${existingList || "None"}`,
                "Distill the user's feedback into 1-2 crisp, durable, actionable Memory items (category: preference, playbook, fact, or reflection) and a short confirmation message.",
              ].join("\n\n"),
              config: {
                responseMimeType: "application/json",
                responseSchema: {
                  type: Type.OBJECT,
                  properties: {
                    acknowledgment: {
                      type: Type.STRING,
                      description: "Short 1-sentence confirmation of what Metis learned.",
                    },
                    memories: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          category: {
                            type: Type.STRING,
                            description: "One of: preference, playbook, fact, reflection",
                          },
                          content: {
                            type: Type.STRING,
                            description: "Durable learned rule or preference under 180 chars",
                          },
                        },
                        required: ["category", "content"],
                      },
                    },
                  },
                  required: ["acknowledgment", "memories"],
                },
              },
            })
          );
          break;
        } catch (err) {
          lastErr = err;
          if (isFailoverError(err)) continue;
          throw err;
        }
      }

      if (!response) {
        throw lastErr ?? new Error("Unable to consolidate feedback.");
      }

      const parsed = JSON.parse((response.text || "{}").trim()) as {
        acknowledgment?: string;
        memories?: Array<{ category?: string; content?: string }>;
      };

      const memories = (parsed.memories || [])
        .filter((m) => m?.content && m.content.trim().length > 0)
        .slice(0, 2)
        .map((m) => {
          const cat = String(m.category || "playbook").toLowerCase();
          return {
            category: ["preference", "playbook", "fact", "reflection"].includes(cat)
              ? cat
              : "playbook",
            content: m.content!.trim().slice(0, 200),
          };
        });

      res.json({
        acknowledgment:
          parsed.acknowledgment || "Feedback consolidated into Memory Vault.",
        memories,
      });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({
        error: formatted.message,
        needsPaidKey: formatted.needsPaidKey,
      });
    }
  });

  return router;
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: "60mb" }));
  app.use(express.urlencoded({ extended: true, limit: "60mb" }));

  app.use("/api", buildApiRouter());

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Metis server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start Metis server:", err);
  process.exit(1);
});
