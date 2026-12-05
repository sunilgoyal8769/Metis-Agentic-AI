import "dotenv/config";
import crypto from "crypto";
import express from "express";
import fs from "fs";
import multer from "multer";
import os from "os";
import {
  GoogleGenAI,
  ThinkingLevel,
  Type,
  type FunctionDeclaration,
} from "@google/genai";

// ---------------------------------------------------------------------------
// Media Synthesis & SVG Sanitization Helpers (inlined so api/index.ts has
// zero relative ESM imports and runs cleanly on Vercel, Node 22, and tsx)
// ---------------------------------------------------------------------------

interface CompositionNote {
  midi: number;
  beat: number;
  duration: number;
  velocity?: number;
}

interface CompositionChord {
  midiNotes: number[];
  beat: number;
  duration: number;
}

interface AiMusicScore {
  title: string;
  bpm: number;
  bars: number;
  timbre:
    | "warm_pad"
    | "electric_piano"
    | "cinematic_strings"
    | "ambient_bell"
    | "lofi_keys"
    | "synth_lead";
  drumStyle: "none" | "soft_lofi" | "electronic" | "cinematic_pulse";
  chords: CompositionChord[];
  melody: CompositionNote[];
  bass: CompositionNote[];
  lyrics: string;
}

function getAspectDimensions(aspectRatio: string): {
  width: number;
  height: number;
} {
  switch (aspectRatio) {
    case "1:1":
      return { width: 1024, height: 1024 };
    case "4:3":
      return { width: 1200, height: 900 };
    case "3:4":
      return { width: 900, height: 1200 };
    case "9:16":
      return { width: 720, height: 1280 };
    case "16:9":
    default:
      return { width: 1280, height: 720 };
  }
}

function sanitizeSvgMarkup(
  rawText: string,
  width: number,
  height: number
): string {
  let cleaned = rawText
    .replace(/```(?:svg|xml|html)?\s*/gi, "")
    .replace(/```/g, "")
    .trim();

  const svgMatch = cleaned.match(/<svg[\s\S]*?<\/svg>/i);
  if (svgMatch) {
    cleaned = svgMatch[0];
  } else {
    cleaned = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">${cleaned}</svg>`;
  }

  cleaned = cleaned
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "")
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
    .replace(/<object[\s\S]*?<\/object>/gi, "")
    .replace(/<embed[^>]*>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(
      /(?:xlink:)?href\s*=\s*(?:"(?:https?:|javascript:|data:text\/html)[^"]*"|'(?:https?:|javascript:|data:text\/html)[^']*')/gi,
      ""
    );

  cleaned = cleaned.replace(/<svg\b([^>]*)>/i, (_full, attrs: string) => {
    let nextAttrs = attrs;
    if (!/\bxmlns=/.test(nextAttrs)) {
      nextAttrs += ` xmlns="http://www.w3.org/2000/svg"`;
    }
    if (!/\bviewBox=/i.test(nextAttrs)) {
      nextAttrs += ` viewBox="0 0 ${width} ${height}"`;
    }
    if (!/\bwidth=/.test(nextAttrs)) {
      nextAttrs += ` width="${width}"`;
    }
    if (!/\bheight=/.test(nextAttrs)) {
      nextAttrs += ` height="${height}"`;
    }
    return `<svg${nextAttrs}>`;
  });

  return cleaned;
}

function midiToFreq(midi: number): number {
  const clamped = Math.max(24, Math.min(108, midi));
  return 440 * Math.pow(2, (clamped - 69) / 12);
}

function clampNum(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function envelope(
  t: number,
  dur: number,
  attack: number,
  decay: number,
  sustain: number,
  release: number
): number {
  if (t < 0 || t > dur + release) return 0;
  if (t < attack) return t / Math.max(0.001, attack);
  if (t < attack + decay) {
    const p = (t - attack) / Math.max(0.001, decay);
    return 1 - (1 - sustain) * p;
  }
  if (t <= dur) return sustain;
  const rp = (t - dur) / Math.max(0.001, release);
  return sustain * Math.max(0, 1 - rp);
}

function sampleOscillator(
  phase: number,
  timbre: AiMusicScore["timbre"],
  t: number
): number {
  const s1 = Math.sin(phase);
  const s2 = Math.sin(phase * 2);
  const s3 = Math.sin(phase * 3);
  const s4 = Math.sin(phase * 4);

  switch (timbre) {
    case "electric_piano":
      return (
        s1 * 0.68 +
        s2 * 0.22 * Math.exp(-t * 2.5) +
        s3 * 0.08 * Math.exp(-t * 5.0) +
        s4 * 0.04 * Math.exp(-t * 9.0)
      );
    case "cinematic_strings": {
      const vib = Math.sin(2 * Math.PI * 5.2 * t) * 0.012;
      return (
        Math.sin(phase + vib) * 0.55 +
        Math.sin(phase * 2 + vib * 1.5) * 0.25 +
        Math.sin(phase * 3) * 0.12 +
        Math.sin(phase * 4) * 0.06
      );
    }
    case "ambient_bell":
      return (
        s1 * 0.6 +
        Math.sin(phase * 2.756) * 0.25 * Math.exp(-t * 3.2) +
        Math.sin(phase * 5.404) * 0.12 * Math.exp(-t * 5.5)
      );
    case "lofi_keys": {
      const wow = Math.sin(2 * Math.PI * 1.4 * t) * 0.018;
      return (
        Math.sin(phase + wow) * 0.72 +
        Math.sin(phase * 2 + wow) * 0.18 +
        Math.sin(phase * 3) * 0.05
      );
    }
    case "synth_lead":
      return s1 * 0.45 + s2 * 0.25 + s3 * 0.18 + s4 * 0.1;
    case "warm_pad":
    default:
      return s1 * 0.62 + s2 * 0.24 + s3 * 0.1 + Math.sin(phase * 0.5) * 0.08;
  }
}

function synthesizeScoreToWavBase64(score: AiMusicScore): string {
  const sampleRate = 22050;
  const bpm = clampNum(Number(score.bpm) || 96, 56, 165);
  const secPerBeat = 60 / bpm;
  const bars = clampNum(Number(score.bars) || 8, 4, 12);
  const totalBeats = bars * 4;
  // Cap at 22s so base64 WAV stays well under Vercel's 4.5MB serverless payload limit
  const totalSeconds = Math.min(22, totalBeats * secPerBeat + 1.8);
  const totalSamples = Math.floor(totalSeconds * sampleRate);

  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);

  const addVoice = (
    midi: number,
    startBeat: number,
    durBeats: number,
    gain: number,
    pan: number,
    timbre: AiMusicScore["timbre"],
    adsr: [number, number, number, number]
  ) => {
    const startTime = Math.max(0, startBeat) * secPerBeat;
    const durSec = Math.max(0.12, durBeats * secPerBeat);
    const [att, dec, sus, rel] = adsr;
    const startIdx = Math.floor(startTime * sampleRate);
    const endIdx = Math.min(
      totalSamples,
      Math.floor((startTime + durSec + rel) * sampleRate)
    );
    if (startIdx >= totalSamples || endIdx <= startIdx) return;

    const freq = midiToFreq(midi);
    const freqDetune = freq * 1.003;
    const lGain = gain * Math.cos(((pan + 1) * Math.PI) / 4);
    const rGain = gain * Math.sin(((pan + 1) * Math.PI) / 4);

    for (let i = startIdx; i < endIdx; i += 1) {
      const t = (i - startIdx) / sampleRate;
      const env = envelope(t, durSec, att, dec, sus, rel);
      if (env <= 0.0001) continue;
      const sL = sampleOscillator(2 * Math.PI * freq * t, timbre, t) * env;
      const sR = sampleOscillator(2 * Math.PI * freqDetune * t, timbre, t) * env;
      left[i] += sL * lGain;
      right[i] += sR * rGain;
    }
  };

  const chords =
    Array.isArray(score.chords) && score.chords.length > 0
      ? score.chords
      : [
          { midiNotes: [57, 60, 64, 67], beat: 0, duration: 4 },
          { midiNotes: [53, 57, 60, 64], beat: 4, duration: 4 },
          { midiNotes: [48, 52, 55, 60], beat: 8, duration: 4 },
          { midiNotes: [55, 59, 62, 67], beat: 12, duration: 4 },
        ];

  const chordLoopLen = Math.max(
    4,
    ...chords.map((c) => (Number(c.beat) || 0) + (Number(c.duration) || 4))
  );
  for (let offset = 0; offset < totalBeats; offset += chordLoopLen) {
    for (const chord of chords) {
      const notes = Array.isArray(chord.midiNotes)
        ? chord.midiNotes.slice(0, 5)
        : [];
      const b = offset + (Number(chord.beat) || 0);
      if (b >= totalBeats) continue;
      const d = Math.min(Number(chord.duration) || 4, totalBeats - b);
      notes.forEach((midi, idx) => {
        const pan = notes.length > 1 ? -0.35 + (0.7 * idx) / (notes.length - 1) : 0;
        addVoice(
          Number(midi) || 60,
          b,
          d,
          0.11,
          pan,
          score.timbre || "warm_pad",
          [0.08, 0.25, 0.72, 0.45]
        );
      });
    }
  }

  const bassNotes =
    Array.isArray(score.bass) && score.bass.length > 0
      ? score.bass
      : chords.map((c) => ({
          midi: Math.max(33, (c.midiNotes?.[0] || 48) - 12),
          beat: c.beat,
          duration: c.duration,
          velocity: 0.75,
        }));

  const bassLoopLen = Math.max(
    4,
    ...bassNotes.map((n) => (Number(n.beat) || 0) + (Number(n.duration) || 2))
  );
  for (let offset = 0; offset < totalBeats; offset += bassLoopLen) {
    for (const note of bassNotes) {
      const b = offset + (Number(note.beat) || 0);
      if (b >= totalBeats) continue;
      const d = Math.min(Number(note.duration) || 2, totalBeats - b);
      const vel = clampNum(Number(note.velocity) || 0.75, 0.2, 1);
      addVoice(
        clampNum(Number(note.midi) || 40, 28, 55),
        b,
        d,
        0.24 * vel,
        0,
        "warm_pad",
        [0.02, 0.12, 0.75, 0.18]
      );
    }
  }

  const melody = Array.isArray(score.melody) ? score.melody : [];
  if (melody.length > 0) {
    const melLoopLen = Math.max(
      4,
      ...melody.map((n) => (Number(n.beat) || 0) + (Number(n.duration) || 1))
    );
    for (let offset = 0; offset < totalBeats; offset += melLoopLen) {
      for (const note of melody) {
        const b = offset + (Number(note.beat) || 0);
        if (b >= totalBeats) continue;
        const d = Math.min(Number(note.duration) || 1, totalBeats - b);
        const vel = clampNum(Number(note.velocity) || 0.8, 0.25, 1);
        addVoice(
          clampNum(Number(note.midi) || 72, 55, 96),
          b,
          d,
          0.2 * vel,
          0.12,
          score.timbre === "warm_pad" ? "electric_piano" : score.timbre,
          [0.015, 0.14, 0.55, 0.25]
        );
      }
    }
  }

  const drumStyle = score.drumStyle || "soft_lofi";
  if (drumStyle !== "none") {
    let noiseSeed = 1337;
    const nextNoise = () => {
      noiseSeed = (noiseSeed * 16807) % 2147483647;
      return (noiseSeed / 2147483647) * 2 - 1;
    };

    const addKick = (beat: number, amp: number) => {
      const startIdx = Math.floor(beat * secPerBeat * sampleRate);
      const len = Math.floor(0.18 * sampleRate);
      for (let i = 0; i < len && startIdx + i < totalSamples; i += 1) {
        const t = i / sampleRate;
        const freq = 130 * Math.exp(-t * 28) + 42;
        const env = Math.exp(-t * 18) * amp;
        const s = Math.sin(2 * Math.PI * freq * t) * env;
        left[startIdx + i] += s;
        right[startIdx + i] += s;
      }
    };

    const addSnare = (beat: number, amp: number) => {
      const startIdx = Math.floor(beat * secPerBeat * sampleRate);
      const len = Math.floor(0.14 * sampleRate);
      for (let i = 0; i < len && startIdx + i < totalSamples; i += 1) {
        const t = i / sampleRate;
        const env = Math.exp(-t * 24) * amp;
        const body = Math.sin(2 * Math.PI * 190 * t) * 0.35;
        const snap = nextNoise() * 0.65;
        const s = (body + snap) * env;
        left[startIdx + i] += s * 0.95;
        right[startIdx + i] += s * 1.05;
      }
    };

    const addHat = (beat: number, amp: number) => {
      const startIdx = Math.floor(beat * secPerBeat * sampleRate);
      const len = Math.floor(0.045 * sampleRate);
      for (let i = 0; i < len && startIdx + i < totalSamples; i += 1) {
        const t = i / sampleRate;
        const env = Math.exp(-t * 65) * amp;
        const s = nextNoise() * env;
        left[startIdx + i] += s * 0.8;
        right[startIdx + i] += s * 1.1;
      }
    };

    for (let beat = 0; beat < totalBeats; beat += 0.5) {
      const posInBar = beat % 4;
      if (drumStyle === "soft_lofi") {
        if (posInBar === 0 || posInBar === 2.5) addKick(beat, 0.24);
        if (posInBar === 1 || posInBar === 3) addSnare(beat, 0.11);
        addHat(beat, posInBar % 1 === 0 ? 0.045 : 0.025);
      } else if (drumStyle === "electronic") {
        if (posInBar % 1 === 0) addKick(beat, 0.28);
        if (posInBar === 1 || posInBar === 3) addSnare(beat, 0.16);
        addHat(beat, posInBar % 1 === 0.5 ? 0.07 : 0.035);
      } else if (drumStyle === "cinematic_pulse") {
        if (posInBar === 0 || posInBar === 1.5 || posInBar === 3) {
          addKick(beat, 0.3);
        }
        if (posInBar === 2) addSnare(beat, 0.14);
      }
    }
  }

  const delayL = Math.floor(secPerBeat * 0.75 * sampleRate);
  const delayR = Math.floor(secPerBeat * 0.5 * sampleRate);
  for (let i = 0; i < totalSamples; i += 1) {
    if (i >= delayL) left[i] += right[i - delayL] * 0.22;
    if (i >= delayR) right[i] += left[i - delayR] * 0.18;
  }

  let peak = 0.001;
  for (let i = 0; i < totalSamples; i += 1) {
    peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
  }
  const norm = Math.min(1, 0.88 / peak);
  const fadeSamples = Math.floor(1.0 * sampleRate);

  const numChannels = 2;
  const bitsPerSample = 16;
  const dataBytes = totalSamples * numChannels * 2;
  const buffer = Buffer.alloc(44 + dataBytes);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataBytes, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * numChannels * (bitsPerSample / 8), 28);
  buffer.writeUInt16LE(numChannels * (bitsPerSample / 8), 32);
  buffer.writeUInt16LE(bitsPerSample, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataBytes, 40);

  let offset = 44;
  for (let i = 0; i < totalSamples; i += 1) {
    const fade =
      i > totalSamples - fadeSamples
        ? Math.max(0, (totalSamples - i) / fadeSamples)
        : 1;
    const lSample = Math.tanh(left[i] * norm) * fade;
    const rSample = Math.tanh(right[i] * norm) * fade;
    buffer.writeInt16LE(Math.round(clampNum(lSample, -1, 1) * 32767), offset);
    offset += 2;
    buffer.writeInt16LE(Math.round(clampNum(rSample, -1, 1) * 32767), offset);
    offset += 2;
  }

  return buffer.toString("base64");
}

// ---------------------------------------------------------------------------
// API Client & Error Handling
// ---------------------------------------------------------------------------

const upload = multer({
  dest: os.tmpdir(),
  limits: { fileSize: 100 * 1024 * 1024 },
});

function getApiKey(): string {
  return (
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    ""
  ).trim();
}

let cachedKey = "";
let cachedAi: GoogleGenAI | null = null;
let cachedV1BetaAi: GoogleGenAI | null = null;

function getAiClients(): { ai: GoogleGenAI; v1betaAi: GoogleGenAI } {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set in environment.");
  }
  if (!cachedAi || !cachedV1BetaAi || cachedKey !== apiKey) {
    cachedKey = apiKey;
    cachedAi = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    cachedV1BetaAi = new GoogleGenAI({
      apiKey,
      apiVersion: "v1beta",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return { ai: cachedAi, v1betaAi: cachedV1BetaAi };
}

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
  retries = process.env.VERCEL ? 1 : 2,
  baseDelayMs = process.env.VERCEL ? 500 : 800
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

function formatApiError(err: unknown): FormattedError {
  const raw = err instanceof Error ? err.message : String(err);
  const cleanMsg = extractCleanErrorMessage(raw);
  const statusMatch = raw.match(/\b(400|401|403|404|429|500|503)\b/);
  const parsedStatus = statusMatch ? Number(statusMatch[1]) : 500;

  if (raw.includes("GEMINI_API_KEY is not set")) {
    return {
      status: 500,
      message: process.env.VERCEL
        ? "Server API key is missing. Add GEMINI_API_KEY in Vercel Project Settings → Environment Variables, then redeploy."
        : "Server API key is missing. Configure GEMINI_API_KEY in your environment secrets.",
    };
  }

  if (
    raw.includes("API_KEY_INVALID") ||
    raw.includes("PERMISSION_DENIED") ||
    parsedStatus === 401 ||
    parsedStatus === 403
  ) {
    return {
      status: 403,
      message: process.env.VERCEL
        ? "Server API key authentication failed. Verify GEMINI_API_KEY in your Vercel Environment Variables and redeploy."
        : "Authentication failed or access was denied. Verify GEMINI_API_KEY in your environment secrets.",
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
        "Metis is currently rate-limited on the free tier. Wait a few seconds and click Try Again.",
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

  if (normalized === "LOW") return ThinkingLevel.LOW;
  if (normalized === "MEDIUM") return ThinkingLevel.MEDIUM;
  if (normalized === "HIGH") return ThinkingLevel.HIGH;
  if (normalized === "XHIGH") {
    return (
      (ThinkingLevel as Record<string, ThinkingLevel>).XHIGH ??
      ("XHIGH" as ThinkingLevel)
    );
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
  client: GoogleGenAI
) {
  let uploaded = await client.files.upload({
    file: filePath,
    config: { mimeType },
  });

  const maxAttempts = 20;
  let attempts = 0;
  while (uploaded.state === "PROCESSING" && attempts < maxAttempts) {
    attempts += 1;
    await new Promise((resolve) => setTimeout(resolve, 2500));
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

// ---------------------------------------------------------------------------
// Express API Router
// ---------------------------------------------------------------------------

export function buildApiRouter(): express.Router {
  const router = express.Router();

  // 0. Health / configuration check
  router.get("/health", (_req, res) => {
    res.json({
      ok: true,
      configured: Boolean(getApiKey()),
      runtime: process.env.VERCEL ? "vercel" : "node",
    });
  });

  // 1. Streaming Multimodal Chat (SSE)
  router.post("/chat/stream", async (req, res) => {
    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");
    res.flushHeaders?.();

    const sendEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      const { ai } = getAiClients();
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
      const formatted = formatApiError(err);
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
      const { ai } = getAiClients();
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
          const uploaded = await uploadAndWaitForFile(
            req.file.path,
            mimeType,
            ai
          );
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
      const formatted = formatApiError(err);
      res.status(formatted.status).json({
        error: formatted.message,
        needsPaidKey: formatted.needsPaidKey,
      });
    } finally {
      await cleanupFile(uploadedPath);
    }
  });

  // 3. Speech Synthesis & Voice Design (v1beta)
  router.post("/audio/tts", async (req, res) => {
    try {
      const { v1betaAi } = getAiClients();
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

        const response = await v1betaAi.models.generateContent({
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
          throw new Error("No audio data returned by speech synthesis.");
        }

        res.json({
          audioBase64: base64Audio,
          mimeType: "audio/wav",
          model: "metis-voice-studio",
        });
        return;
      }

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

      const response = await v1betaAi.models.generateContent({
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
        throw new Error("No audio data returned by speech synthesis.");
      }

      res.json({
        audioBase64: base64Audio,
        mimeType: "audio/wav",
        model: "metis-voice-studio",
      });
    } catch (err) {
      const formatted = formatApiError(err);
      res.status(formatted.status).json({
        error: formatted.message,
        needsPaidKey: formatted.needsPaidKey,
      });
    }
  });

  // 4. Audio Transcription (v1beta with automatic failover)
  router.post("/audio/transcribe", upload.single("audio"), async (req, res) => {
    const uploadedPath = req.file?.path;
    try {
      const { ai, v1betaAi } = getAiClients();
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
      try {
        const response = await withRetry(() =>
          v1betaAi.models.generateContent({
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
      }

      res.json({
        transcript: transcriptText,
        model: "metis-transcribe",
      });
    } catch (err) {
      const formatted = formatApiError(err);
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
      const { ai } = getAiClients();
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
      const formatted = formatApiError(err);
      res.status(formatted.status).json({
        error: formatted.message,
        needsPaidKey: formatted.needsPaidKey,
      });
    }
  });

  // 6. Image Generation & AI Photo Editing (100% Free-Tier)
  router.post("/image/generate", async (req, res) => {
    try {
      const { ai } = getAiClients();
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
      const formatted = formatApiError(err);
      res.status(formatted.status).json({
        error: formatted.message,
        needsPaidKey: formatted.needsPaidKey,
      });
    }
  });

  // 7. Video Generation, Storyboard Animate, Edit & Extend (100% Free-Tier)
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
        const { ai } = getAiClients();
        const prompt = String(req.body?.prompt || "").trim();
        const mode = String(req.body?.mode || "text").trim();
        const aspectRatio =
          String(req.body?.aspectRatio || "16:9") === "9:16" ? "9:16" : "16:9";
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
            durationSec: Math.max(
              1.5,
              Math.min(6, Number(sc.durationSec) || perSceneSec)
            ),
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
            panXStart: Math.max(
              -0.08,
              Math.min(0.08, Number(sc.panXStart) || -0.02)
            ),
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
        const formatted = formatApiError(err);
        res.status(formatted.status).json({
          error: formatted.message,
          needsPaidKey: formatted.needsPaidKey,
        });
      } finally {
        await Promise.all(tempPaths.map((p) => cleanupFile(p)));
      }
    }
  );

  // 8. Autonomous Self-Learning Agent Run (SSE Multi-Step Tool Loop + Post-Run Reflection)
  router.post("/agent/run", async (req, res) => {
    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");
    res.flushHeaders?.();

    const sendEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      const { ai } = getAiClients();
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
      const formatted = formatApiError(err);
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
      const { ai } = getAiClients();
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
      const formatted = formatApiError(err);
      res.status(formatted.status).json({
        error: formatted.message,
        needsPaidKey: formatted.needsPaidKey,
      });
    }
  });

  router.use((_req, res) => {
    res.status(404).json({ error: "API route not found." });
  });

  return router;
}

// ---------------------------------------------------------------------------
// Vercel Serverless Function Export
// ---------------------------------------------------------------------------

const apiApp = express();
apiApp.use(express.json({ limit: "60mb" }));
apiApp.use(express.urlencoded({ extended: true, limit: "60mb" }));

const sharedRouter = buildApiRouter();
apiApp.use("/api", sharedRouter);
apiApp.use("/", sharedRouter);

export default apiApp;
