import {
  AlertCircle,
  Check,
  Copy,
  Download,
  FileCode2,
  Loader2,
  ScanSearch,
  Upload,
  Volume2,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import {
  analyzeMedia,
  downloadDataUrl,
  formatBytes,
  generateSpeech,
} from "../lib/api";
import type { GeneratedAsset, TextModelId } from "../types/metis";
import { MarkdownRenderer } from "./MarkdownRenderer";

interface AnalyzeStudioProps {
  incomingMedia?: {
    dataUrl: string;
    mimeType: string;
    name: string;
  } | null;
  onClearIncoming?: () => void;
  onSaveAsset: (asset: GeneratedAsset) => void;
}

const ANALYSIS_LENSES = [
  { id: "deep", label: "Deep Breakdown", desc: "Full multimodal inspection" },
  { id: "extract", label: "Structured Extract", desc: "OCR, entities & tables" },
  { id: "creative", label: "Creative Critique", desc: "Framing, tone & edits" },
  { id: "technical", label: "Technical Audit", desc: "Code, diagrams & specs" },
  {
    id: "accessibility",
    label: "Alt & Transcript",
    desc: "WCAG descriptions & speech",
  },
];

export function AnalyzeStudio({
  incomingMedia,
  onClearIncoming,
  onSaveAsset,
}: AnalyzeStudioProps) {
  const [sourceKind, setSourceKind] = useState<"file" | "text">("file");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [textContent, setTextContent] = useState("");
  const [mode, setMode] = useState("deep");
  const [model, setModel] = useState<TextModelId>("gemini-3.1-flash-lite");
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState<{
    analysis: string;
    model: string;
    fileName: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!incomingMedia) return;
    fetch(incomingMedia.dataUrl)
      .then((r) => r.blob())
      .then((blob) => {
        const f = new File([blob], incomingMedia.name, {
          type: incomingMedia.mimeType || blob.type,
        });
        setSourceKind("file");
        setFile(f);
        setPreviewUrl(incomingMedia.dataUrl);
        setResult(null);
        setAudioUrl(null);
        onClearIncoming?.();
      })
      .catch(() => {
        onClearIncoming?.();
      });
  }, [incomingMedia, onClearIncoming]);

  const handleFilePick = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = e.target.files?.[0];
    if (!picked) return;
    setFile(picked);
    setPreviewUrl(URL.createObjectURL(picked));
    setResult(null);
    setAudioUrl(null);
    setError(null);
    e.target.value = "";
  };

  const handleAnalyze = async () => {
    if (isLoading) return;
    if (sourceKind === "file" && !file) return;
    if (sourceKind === "text" && !textContent.trim()) return;

    setIsLoading(true);
    setError(null);
    setAudioUrl(null);

    try {
      const data = await analyzeMedia({
        file: sourceKind === "file" ? file : null,
        textContent: sourceKind === "text" ? textContent : undefined,
        prompt: question.trim(),
        mode,
        model,
      });
      setResult({
        analysis: data.analysis,
        model: data.model,
        fileName: data.fileName,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReadReport = async () => {
    if (!result || isSpeaking) return;
    setIsSpeaking(true);
    try {
      const cleanText = result.analysis.replace(/[#*`_~>-]/g, " ").slice(0, 1400);
      const speech = await generateSpeech({
        mode: "single",
        text: cleanText,
        voiceName: "Charon",
        style: "Analytical, crisp executive briefing",
      });
      const dataUrl = `data:${speech.mimeType};base64,${speech.audioBase64}`;
      setAudioUrl(dataUrl);
      onSaveAsset({
        id: crypto.randomUUID(),
        kind: "audio",
        title: `Analysis Briefing · ${result.fileName}`,
        prompt: cleanText.slice(0, 120),
        dataUrl,
        mimeType: speech.mimeType,
        model: speech.model,
        createdAt: Date.now(),
        meta: "Briefing · Charon · WAV",
      });
    } catch {
      // Ignore optional readout failure
    } finally {
      setIsSpeaking(false);
    }
  };

  const handleExportMarkdown = () => {
    if (!result) return;
    const blob = new Blob([result.analysis], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    downloadDataUrl(url, `metis-analysis-${Date.now().toString().slice(-5)}.md`);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="h-full overflow-y-auto px-4 sm:px-8 py-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[410px_1fr] gap-6 items-start">
        {/* Intake & Configuration */}
        <section className="rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#13161B] p-5 space-y-5">
          <div>
            <h2 className="font-editorial text-xl font-semibold text-neutral-900 dark:text-white">
              Multimodal Analyze
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
              Inspect images, audio, video, PDFs, or source code
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-neutral-100 dark:bg-white/[0.05]">
            <button
              type="button"
              onClick={() => setSourceKind("file")}
              className={`py-2 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                sourceKind === "file"
                  ? "bg-white dark:bg-[#1D222B] text-neutral-900 dark:text-white shadow-xs"
                  : "text-neutral-600 dark:text-neutral-400"
              }`}
            >
              Media / Document File
            </button>
            <button
              type="button"
              onClick={() => setSourceKind("text")}
              className={`py-2 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                sourceKind === "text"
                  ? "bg-white dark:bg-[#1D222B] text-neutral-900 dark:text-white shadow-xs"
                  : "text-neutral-600 dark:text-neutral-400"
              }`}
            >
              Paste Text / Code
            </button>
          </div>

          {sourceKind === "file" ? (
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*,audio/*,.pdf,.txt,.md,.json,.csv,.ts,.tsx,.js,.py"
                onChange={handleFilePick}
                className="hidden"
              />
              {file && previewUrl ? (
                <div className="rounded-lg border border-neutral-200 dark:border-white/10 overflow-hidden bg-neutral-50 dark:bg-[#0D1014]">
                  <div className="flex items-center justify-between px-3 py-2 border-b border-neutral-200 dark:border-white/10 text-xs">
                    <span className="truncate font-medium text-neutral-800 dark:text-neutral-200">
                      {file.name}
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-neutral-500 tabular-nums">
                        {formatBytes(file.size)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setFile(null);
                          setPreviewUrl(null);
                        }}
                        className="text-neutral-400 hover:text-red-500 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="p-3 flex items-center justify-center max-h-56 overflow-hidden">
                    {file.type.startsWith("image/") ? (
                      <img
                        src={previewUrl}
                        alt={file.name}
                        referrerPolicy="no-referrer"
                        className="max-h-48 rounded object-contain"
                      />
                    ) : file.type.startsWith("video/") ? (
                      <video
                        src={previewUrl}
                        controls
                        className="max-h-48 w-full rounded bg-black"
                      />
                    ) : file.type.startsWith("audio/") ? (
                      <audio
                        src={previewUrl}
                        controls
                        className="w-full h-10"
                      />
                    ) : (
                      <div className="py-6 flex flex-col items-center gap-1.5 text-xs text-neutral-500">
                        <FileCode2 className="w-6 h-6" />
                        <span>{file.type || "Document ready for analysis"}</span>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-9 px-4 rounded-lg border border-dashed border-neutral-300 dark:border-white/15 hover:border-amber-600/60 dark:hover:border-[#E5A93B]/60 flex flex-col items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400 transition-colors cursor-pointer"
                >
                  <Upload className="w-5 h-5" />
                  <span className="font-medium text-neutral-800 dark:text-neutral-200">
                    Upload image, video, audio, PDF, or code
                  </span>
                  <span className="text-[11px] text-neutral-500">
                    Videos & large files automatically use the Files API
                  </span>
                </button>
              )}
            </div>
          ) : (
            <textarea
              rows={6}
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              placeholder="Paste source code, logs, research prose, JSON payloads, or legal clauses to audit..."
              className="w-full rounded-lg border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-[#0E1116] p-3 text-xs font-mono text-neutral-900 dark:text-white focus:outline-none focus:border-[#E5A93B]"
            />
          )}

          {/* Analysis Lens Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
              Inspection Lens
            </label>
            <div className="grid grid-cols-1 gap-1.5">
              {ANALYSIS_LENSES.map((lens) => (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => setMode(lens.id)}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg border text-left text-xs transition-colors cursor-pointer ${
                    mode === lens.id
                      ? "border-amber-600 dark:border-[#E5A93B] bg-amber-600/5 dark:bg-[#E5A93B]/10 text-neutral-900 dark:text-white"
                      : "border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-white/[0.03]"
                  }`}
                >
                  <span className="font-medium">{lens.label}</span>
                  <span className="text-[11px] text-neutral-500">
                    {lens.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 text-xs">
            <div className="space-y-1.5">
              <label className="block font-medium text-neutral-700 dark:text-neutral-300">
                Specific Question (Optional)
              </label>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g. Identify every architectural material or flag security bugs..."
                className="w-full rounded-lg border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-[#0E1116] px-3 py-2 text-neutral-900 dark:text-white focus:outline-none focus:border-[#E5A93B]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-medium text-neutral-700 dark:text-neutral-300">
                Analysis Engine
              </label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value as TextModelId)}
                className="w-full rounded-lg border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-[#0E1116] px-3 py-2 text-neutral-900 dark:text-white focus:outline-none focus:border-[#E5A93B]"
              >
                <option value="gemini-4-hydrogen">
                  Metis Core (Default)
                </option>
                <option value="gemini-3.1-flash-lite">
                  Metis Swift (Fast)
                </option>
                <option value="gemini-4-neon">Metis Pro (STEM)</option>
                <option value="gemini-4-carbon">
                  Metis Deep (Audit)
                </option>
              </select>
            </div>
          </div>

          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 flex items-start gap-2.5 text-xs text-red-700 dark:text-red-300">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={
              isLoading ||
              (sourceKind === "file" ? !file : !textContent.trim())
            }
            className="w-full py-2.5 px-4 rounded-lg bg-[#D97706] dark:bg-[#E5A93B] text-white dark:text-[#101216] text-sm font-semibold hover:opacity-90 disabled:opacity-40 transition-opacity inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Inspecting Content...</span>
              </>
            ) : (
              <>
                <ScanSearch className="w-4 h-4" />
                <span>Run Multimodal Analysis</span>
              </>
            )}
          </button>
        </section>

        {/* Analysis Report Pane */}
        <section className="rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#13161B] min-h-[540px] flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-neutral-200 dark:border-white/10">
            <div className="text-xs text-neutral-500 dark:text-neutral-400">
              <span className="font-medium text-neutral-800 dark:text-neutral-200">
                Inspection Report
              </span>
              {result && (
                <>
                  <span className="mx-1.5" aria-hidden="true">
                    ·
                  </span>
                  <span>{result.fileName}</span>
                </>
              )}
            </div>

            {result && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReadReport}
                  disabled={isSpeaking}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/10 cursor-pointer"
                >
                  {isSpeaking ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                  <span>Briefing Audio</span>
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await navigator.clipboard
                      .writeText(result.analysis)
                      .catch(() => {});
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1600);
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/10 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleExportMarkdown}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 hover:opacity-90 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export MD</span>
                </button>
              </div>
            )}
          </div>

          {audioUrl && (
            <div className="px-6 py-3 bg-neutral-50 dark:bg-[#0D1014] border-b border-neutral-200 dark:border-white/10">
              <audio src={audioUrl} controls autoPlay className="w-full h-9" />
            </div>
          )}

          <div className="p-6 flex-1">
            {isLoading ? (
              <div className="py-24 text-center space-y-3">
                <Loader2 className="w-7 h-7 animate-spin text-[#E5A93B] mx-auto" />
                <p className="text-sm font-medium text-neutral-800 dark:text-neutral-200">
                  Analyzing multimodal signals...
                </p>
                <p className="text-xs text-neutral-500">
                  Extracting structure, fine details, and grounded insights
                </p>
              </div>
            ) : result ? (
              <MarkdownRenderer content={result.analysis} />
            ) : (
              <div className="py-24 max-w-md mx-auto text-center space-y-2.5">
                <ScanSearch className="w-8 h-8 mx-auto text-neutral-400 dark:text-neutral-600" />
                <p className="font-editorial text-xl text-neutral-800 dark:text-neutral-200">
                  Drop any artifact to begin inspection
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  Metis inspects photographs, architectural plans, MP4 clips,
                  voice memos, PDFs, and source code using structured analytical
                  lenses.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
