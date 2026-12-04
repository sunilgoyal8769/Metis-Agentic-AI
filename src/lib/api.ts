import type {
  AgentMediaHandoff,
  AgentTaskItem,
  AgentTraceStep,
  GroundingSource,
  MediaAttachment,
  MemoryCategory,
  MemoryItem,
  TextModelId,
  ThinkingDepth,
} from "../types/metis";

export interface ApiErrorInfo {
  message: string;
  needsPaidKey?: boolean;
}

export async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const commaIdx = result.indexOf(",");
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.readAsDataURL(file);
  });
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatTimeAgo(timestamp: number): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSec < 60) return "Just now";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  return new Date(timestamp).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

export function downloadDataUrl(dataUrl: string, filename: string): void {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function streamMetisChat(
  params: {
    messages: Array<{
      role: "user" | "model";
      text: string;
      attachments?: MediaAttachment[];
    }>;
    model: TextModelId;
    thinkingLevel: ThinkingDepth;
    useSearch: boolean;
    useUrlContext: boolean;
    systemInstruction: string;
    memories?: MemoryItem[];
  },
  callbacks: {
    onChunk: (text: string) => void;
    onGrounding: (sources: GroundingSource[]) => void;
    onDone: () => void;
    onError: (err: ApiErrorInfo) => void;
  },
  signal?: AbortSignal
): Promise<void> {
  const response = await fetch("/api/chat/stream", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...params,
      messages: params.messages.map((m) => ({
        role: m.role,
        text: m.text,
        attachments: m.attachments?.map((a) => ({
          mimeType: a.mimeType,
          data: a.data,
          name: a.name,
        })),
      })),
    }),
    signal,
  });

  if (!response.ok || !response.body) {
    const fallback = await response.text().catch(() => "Stream request failed.");
    callbacks.onError({ message: fallback });
    return;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split("\n\n");
    buffer = lines.pop() ?? "";

    for (const block of lines) {
      const dataLine = block
        .split("\n")
        .find((line) => line.startsWith("data: "));
      if (!dataLine) continue;
      try {
        const event = JSON.parse(dataLine.slice(6));
        if (event.type === "chunk" && typeof event.text === "string") {
          callbacks.onChunk(event.text);
        } else if (event.type === "grounding" && Array.isArray(event.sources)) {
          callbacks.onGrounding(event.sources);
        } else if (event.type === "error") {
          callbacks.onError({
            message: event.message || "Generation error.",
            needsPaidKey: Boolean(event.needsPaidKey),
          });
          return;
        } else if (event.type === "done") {
          callbacks.onDone();
          return;
        }
      } catch {
        // Skip partial JSON frames
      }
    }
  }

  callbacks.onDone();
}

export async function generateSpeech(payload: {
  mode: "single" | "voice_design" | "dialogue";
  text?: string;
  voiceName?: string;
  style?: string;
  dialogue?: Array<{ speaker: string; text: string }>;
  speaker1Name?: string;
  speaker1Voice?: string;
  speaker1Style?: string;
  speaker2Name?: string;
  speaker2Voice?: string;
  speaker2Style?: string;
}): Promise<{ audioBase64: string; mimeType: string; model: string }> {
  const res = await fetch("/api/audio/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw Object.assign(new Error(data.error || "Speech synthesis failed."), {
      needsPaidKey: Boolean(data.needsPaidKey),
    });
  }
  return data;
}

export async function transcribeAudio(payload: {
  file?: File;
  audioBase64?: string;
  mimeType?: string;
  includeTimestamps: boolean;
  includeSummary: boolean;
}): Promise<{ transcript: string; model: string }> {
  const form = new FormData();
  if (payload.file) {
    form.append("audio", payload.file);
  } else if (payload.audioBase64) {
    form.append("audioBase64", payload.audioBase64);
    form.append("mimeType", payload.mimeType || "audio/webm");
  }
  form.append("includeTimestamps", String(payload.includeTimestamps));
  form.append("includeSummary", String(payload.includeSummary));

  const res = await fetch("/api/audio/transcribe", {
    method: "POST",
    body: form,
  });
  const data = await res.json();
  if (!res.ok) {
    throw Object.assign(new Error(data.error || "Transcription failed."), {
      needsPaidKey: Boolean(data.needsPaidKey),
    });
  }
  return data;
}

export async function generateMusic(payload: {
  prompt: string;
  model: "lyria-3-clip-preview" | "lyria-3-pro-preview";
  referenceImage?: { data: string; mimeType: string };
}): Promise<{
  audioBase64: string;
  mimeType: string;
  lyrics: string;
  model: string;
}> {
  const res = await fetch("/api/audio/music", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw Object.assign(new Error(data.error || "Music generation failed."), {
      needsPaidKey: Boolean(data.needsPaidKey),
    });
  }
  return data;
}

export async function generateOrEditImage(payload: {
  prompt: string;
  model: "gemini-3.1-flash-lite-image" | "gemini-nano-banana-2.1";
  aspectRatio: string;
  imageSize?: string;
  sourceImage?: { data: string; mimeType: string };
  previousInteractionId?: string;
}): Promise<{
  imageBase64: string;
  mimeType: string;
  caption: string;
  interactionId?: string;
  model: string;
}> {
  const res = await fetch("/api/image/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw Object.assign(new Error(data.error || "Image generation failed."), {
      needsPaidKey: Boolean(data.needsPaidKey),
    });
  }
  return data;
}

export async function generateOrEditVideo(payload: {
  prompt: string;
  mode?: "text" | "animate" | "edit" | "extend";
  aspectRatio: "16:9" | "9:16";
  duration: string;
  resolution: "360p" | "720p" | "1080p" | "4k";
  videoFile?: File | null;
  referenceImages?: File[];
  previousInteractionId?: string;
  onProgress?: (status: string, elapsedSec: number) => void;
  signal?: AbortSignal;
}): Promise<{
  videoBase64: string;
  mimeType: string;
  interactionId?: string;
  model: string;
}> {
  const form = new FormData();
  form.append("prompt", payload.prompt);
  if (payload.mode) {
    form.append("mode", payload.mode);
  }
  form.append("aspectRatio", payload.aspectRatio);
  form.append("duration", payload.duration);
  form.append("resolution", payload.resolution);
  if (payload.previousInteractionId) {
    form.append("previousInteractionId", payload.previousInteractionId);
  }
  if (payload.videoFile) {
    form.append("video", payload.videoFile);
  }
  if (payload.referenceImages) {
    for (const img of payload.referenceImages) {
      form.append("referenceImages", img);
    }
  }

  const startedAt = Date.now();
  const res = await fetch("/api/video/generate", {
    method: "POST",
    body: form,
    signal: payload.signal,
  });
  const data = await res.json();
  if (!res.ok) {
    throw Object.assign(new Error(data.error || "Video generation failed."), {
      needsPaidKey: Boolean(data.needsPaidKey),
    });
  }

  if (data.videoBase64) {
    return {
      videoBase64: data.videoBase64,
      mimeType: data.mimeType || "video/mp4",
      interactionId: data.interactionId,
      model: data.model || "gemini-omni-1.2-flash",
    };
  }

  const interactionId = String(data.interactionId || "");
  if (!interactionId) {
    throw new Error("Video job did not return a tracking ID.");
  }

  payload.onProgress?.(data.status || "in_progress", 0);

  const maxPollMs = 6 * 60 * 1000;
  while (Date.now() - startedAt < maxPollMs) {
    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(resolve, 4000);
      if (payload.signal) {
        if (payload.signal.aborted) {
          clearTimeout(timer);
          reject(new DOMException("Aborted", "AbortError"));
          return;
        }
        payload.signal.addEventListener(
          "abort",
          () => {
            clearTimeout(timer);
            reject(new DOMException("Aborted", "AbortError"));
          },
          { once: true }
        );
      }
    });

    const elapsedSec = Math.floor((Date.now() - startedAt) / 1000);
    const pollRes = await fetch(
      `/api/video/status/${encodeURIComponent(interactionId)}`,
      { signal: payload.signal }
    );
    const pollData = await pollRes.json();

    if (!pollRes.ok) {
      throw Object.assign(
        new Error(pollData.error || "Video generation failed."),
        { needsPaidKey: Boolean(pollData.needsPaidKey) }
      );
    }

    if (pollData.status === "completed" && pollData.videoBase64) {
      return {
        videoBase64: pollData.videoBase64,
        mimeType: pollData.mimeType || "video/mp4",
        interactionId: pollData.interactionId || interactionId,
        model: pollData.model || "gemini-omni-1.2-flash",
      };
    }

    payload.onProgress?.(pollData.status || "in_progress", elapsedSec);
  }

  throw new Error(
    "Video generation timed out after 6 minutes. Try a shorter duration or lower resolution."
  );
}

export async function analyzeMedia(payload: {
  file?: File | null;
  textContent?: string;
  prompt: string;
  mode: string;
  model: TextModelId;
}): Promise<{
  analysis: string;
  model: string;
  fileName: string;
  mimeType: string;
}> {
  const form = new FormData();
  if (payload.file) form.append("file", payload.file);
  if (payload.textContent) form.append("textContent", payload.textContent);
  form.append("prompt", payload.prompt);
  form.append("mode", payload.mode);
  form.append("model", payload.model);

  const res = await fetch("/api/analyze", {
    method: "POST",
    body: form,
  });
  const data = await res.json();
  if (!res.ok) {
    throw Object.assign(new Error(data.error || "Analysis failed."), {
      needsPaidKey: Boolean(data.needsPaidKey),
    });
  }
  return data;
}

export async function runMetisAgent(
  params: {
    goal: string;
    memories: MemoryItem[];
    model: TextModelId;
    useSearch: boolean;
    autoLearn: boolean;
  },
  callbacks: {
    onPlan: (tasks: AgentTaskItem[]) => void;
    onStep: (step: AgentTraceStep) => void;
    onMemorySaved: (memory: {
      category: MemoryCategory;
      content: string;
      source: MemoryItem["source"];
    }) => void;
    onHandoff: (handoff: AgentMediaHandoff) => void;
    onGrounding: (sources: GroundingSource[]) => void;
    onFinal: (text: string) => void;
    onReflection: (
      summary: string,
      learned: Array<{ category: MemoryCategory; content: string }>
    ) => void;
    onDone: () => void;
    onError: (err: ApiErrorInfo) => void;
  },
  signal?: AbortSignal
): Promise<void> {
  const response = await fetch("/api/agent/run", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
    signal,
  });

  if (!response.ok || !response.body) {
    const fallback = await response.text().catch(() => "Agent request failed.");
    callbacks.onError({ message: fallback });
    return;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const blocks = buffer.split("\n\n");
    buffer = blocks.pop() ?? "";

    for (const block of blocks) {
      const dataLine = block
        .split("\n")
        .find((line) => line.startsWith("data: "));
      if (!dataLine) continue;
      try {
        const event = JSON.parse(dataLine.slice(6));
        if (event.type === "plan" && Array.isArray(event.tasks)) {
          callbacks.onPlan(event.tasks);
        } else if (event.type === "step" && event.step) {
          callbacks.onStep(event.step);
        } else if (event.type === "memory_saved" && event.memory) {
          callbacks.onMemorySaved(event.memory);
        } else if (event.type === "handoff" && event.handoff) {
          callbacks.onHandoff(event.handoff);
        } else if (event.type === "grounding" && Array.isArray(event.sources)) {
          callbacks.onGrounding(event.sources);
        } else if (event.type === "final" && typeof event.text === "string") {
          callbacks.onFinal(event.text);
        } else if (event.type === "reflection") {
          callbacks.onReflection(
            event.reflectionSummary || "",
            Array.isArray(event.learnedMemories) ? event.learnedMemories : []
          );
        } else if (event.type === "error") {
          callbacks.onError({
            message: event.message || "Agent execution failed.",
            needsPaidKey: Boolean(event.needsPaidKey),
          });
          return;
        } else if (event.type === "done") {
          callbacks.onDone();
          return;
        }
      } catch {
        // Ignore incomplete SSE chunks
      }
    }
  }

  callbacks.onDone();
}

export async function teachMetisFeedback(payload: {
  goalOrPrompt: string;
  assistantOutput: string;
  userFeedback: string;
  existingMemories: MemoryItem[];
}): Promise<{
  acknowledgment: string;
  memories: Array<{ category: MemoryCategory; content: string }>;
}> {
  const res = await fetch("/api/agent/reflect", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Unable to save teaching feedback.");
  }
  return data;
}
