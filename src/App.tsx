import {
  Archive,
  AudioLines,
  FileSearch,
  Film,
  Image as ImageIcon,
  Languages,
  Menu,
  MessageSquare,
  Moon,
  Network,
  Plus,
  Radio,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Trash2,
  Workflow,
  X,
} from "lucide-react";
import { type ComponentType, lazy, Suspense, useEffect, useState } from "react";
import { AgentStudio } from "./components/AgentStudio";
import { AnalyzeStudio } from "./components/AnalyzeStudio";
import { AudioStudio } from "./components/AudioStudio";
import { DeepResearchStudio } from "./components/DeepResearchStudio";
import { DialogueStudio } from "./components/DialogueStudio";
import { DownloadApkSection } from "./components/DownloadApkSection";
import {
  ImageEditorStudio,
  type IncomingEditorImage,
} from "./components/ImageEditorStudio";
import { ImageStudio } from "./components/ImageStudio";
import { LiveTranslateStudio } from "./components/LiveTranslateStudio";
import { LiveVoiceStudio } from "./components/LiveVoiceStudio";
import { DocumentSparkleIcon } from "./components/documents/DocumentIcon";
import { MedicalCrossPulseIcon } from "./components/medical/MedicalIcon";
import { MusicWaveIcon } from "./components/music/MusicIconAndPlayer";
import { ResumeSparkleIcon } from "./components/resume/ResumeIcon";

const ResumeStudioModule = lazy(
  () => import("./components/resume/ResumeStudioModule")
);

const MusicStudioModule = lazy(
  () => import("./components/music/MusicStudioModule")
);

const DocumentStudioModule = lazy(() =>
  import("./components/documents/DocumentStudioModule").then((m) => ({
    default: m.DocumentStudioModule,
  }))
);

const MedicalAssistanceModule = lazy(() =>
  import("./components/medical/MedicalAssistanceModule").then((m) => ({
    default: m.MedicalAssistanceModule,
  }))
);
import { AndroidServerConfigButton } from "./components/AndroidServerConfigButton";
import { MetisMark } from "./components/MetisMark";
import {
  OfflineIndicator,
  PWAInstallButton,
} from "./components/PWAInstallButton";
import { SearchMatchStudio } from "./components/SearchMatchStudio";
import { StudioGalleryDrawer } from "./components/StudioGalleryDrawer";
import { VideoStudio } from "./components/VideoStudio";
import { formatTimeAgo } from "./lib/api";
import type {
  ChatSession,
  GeneratedAsset,
  MemoryCategory,
  MemoryItem,
  StudioTab,
} from "./types/metis";

const SESSIONS_STORAGE_KEY = "metis_sessions_v1";
const MEMORIES_STORAGE_KEY = "metis_memories_v1";
const THEME_STORAGE_KEY = "metis_theme_v1";

function createFreshSession(): ChatSession {
  return {
    id: crypto.randomUUID(),
    title: "New dialogue",
    updatedAt: Date.now(),
    model: "gemini-3.1-flash-lite",
    thinkingLevel: "auto",
    useSearch: false,
    useUrlContext: false,
    systemInstruction: "",
    messages: [],
  };
}

function loadInitialSessions(): ChatSession[] {
  try {
    const raw = localStorage.getItem(SESSIONS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to clean session
  }
  return [createFreshSession()];
}

function loadInitialMemories(): MemoryItem[] {
  try {
    const raw = localStorage.getItem(MEMORIES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to empty memory vault
  }
  return [];
}

const STUDIO_NAV: Array<{
  id: StudioTab;
  label: string;
  icon: ComponentType<{ className?: string }>;
}> = [
  { id: "dialogue", label: "Dialogue", icon: MessageSquare },
  {
    id: "resume",
    label: "Resume Studio",
    icon: ResumeSparkleIcon,
  },
  {
    id: "music",
    label: "Music Studio",
    icon: MusicWaveIcon,
  },
  {
    id: "documents",
    label: "Document Studio",
    icon: DocumentSparkleIcon,
  },
  {
    id: "medical",
    label: "Medical Assistance",
    icon: MedicalCrossPulseIcon,
  },
  { id: "voice", label: "Live Voice", icon: Radio },
  { id: "agent", label: "Agent & Memory", icon: Workflow },
  { id: "research", label: "Deep Research", icon: Sparkles },
  { id: "search", label: "Smart Search", icon: Network },
  { id: "translate", label: "Live Translate", icon: Languages },
  { id: "analyze", label: "Analyze Docs", icon: FileSearch },
  { id: "image", label: "Image Studio", icon: ImageIcon },
  { id: "image-editor", label: "Image Editor", icon: SlidersHorizontal },
  { id: "video", label: "Video Studio", icon: Film },
  { id: "audio", label: "Audio Studio", icon: AudioLines },
];

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === "light") return false;
      return true;
    } catch {
      return true;
    }
  });

  const [activeTab, setActiveTab] = useState<StudioTab>("dialogue");
  const [sessions, setSessions] = useState<ChatSession[]>(loadInitialSessions);
  const [activeSessionId, setActiveSessionId] = useState<string>(
    () => loadInitialSessions()[0].id
  );
  const [memories, setMemories] = useState<MemoryItem[]>(loadInitialMemories);
  const [assets, setAssets] = useState<GeneratedAsset[]>([]);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [studioPrefill, setStudioPrefill] = useState<{
    tab: StudioTab;
    prompt: string;
  } | null>(null);
  const [incomingAnalyzeMedia, setIncomingAnalyzeMedia] = useState<{
    dataUrl: string;
    mimeType: string;
    name: string;
  } | null>(null);
  const [incomingEditorImage, setIncomingEditorImage] =
    useState<IncomingEditorImage | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", darkMode ? "#0B0D10" : "#F6F6F4");
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, darkMode ? "dark" : "light");
    } catch {
      // Ignore storage quota issues
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      const lightSessions = sessions.slice(0, 20).map((s) => ({
        ...s,
        messages: s.messages.map((m) => ({
          ...m,
          attachments: m.attachments?.map((a) => ({
            ...a,
            data: "",
            previewUrl: undefined,
          })),
        })),
      }));
      localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(lightSessions));
    } catch {
      // Ignore storage quota issues
    }
  }, [sessions]);

  useEffect(() => {
    try {
      localStorage.setItem(
        MEMORIES_STORAGE_KEY,
        JSON.stringify(memories.slice(0, 60))
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [memories]);

  useEffect(() => {
    const onAndroidBack = () => {
      if (mobileNavOpen) {
        setMobileNavOpen(false);
        return;
      }
      if (galleryOpen) {
        setGalleryOpen(false);
        return;
      }
      if (activeTab !== "dialogue") {
        setActiveTab("dialogue");
      }
    };
    window.addEventListener("metis-android-back", onAndroidBack);
    return () => window.removeEventListener("metis-android-back", onAndroidBack);
  }, [mobileNavOpen, galleryOpen, activeTab]);

  const activeSession =
    sessions.find((s) => s.id === activeSessionId) || sessions[0];

  const handleUpdateActiveSession = (
    updater: (prev: ChatSession) => ChatSession
  ) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === activeSession.id ? updater(s) : s))
    );
  };

  const handleAddMemory = (
    category: MemoryCategory,
    content: string,
    source: MemoryItem["source"]
  ) => {
    const clean = content.trim();
    if (!clean) return;
    const normalized = clean.toLowerCase();

    setMemories((prev) => {
      const existing = prev.find(
        (m) => m.content.trim().toLowerCase() === normalized
      );
      if (existing) {
        return prev.map((m) =>
          m.id === existing.id
            ? {
                ...m,
                reinforcements: m.reinforcements + 1,
                updatedAt: Date.now(),
              }
            : m
        );
      }
      const next: MemoryItem = {
        id: crypto.randomUUID(),
        category,
        content: clean,
        source,
        reinforcements: 1,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      return [next, ...prev];
    });
  };

  const handleReinforceMemory = (id: string) => {
    setMemories((prev) =>
      prev.map((m) =>
        m.id === id
          ? { ...m, reinforcements: m.reinforcements + 1, updatedAt: Date.now() }
          : m
      )
    );
  };

  const handleDeleteMemory = (id: string) => {
    setMemories((prev) => prev.filter((m) => m.id !== id));
  };

  const handleClearMemories = () => {
    setMemories([]);
  };

  const handleNewSession = () => {
    const fresh = createFreshSession();
    setSessions((prev) => [fresh, ...prev]);
    setActiveSessionId(fresh.id);
    setActiveTab("dialogue");
    setMobileNavOpen(false);
  };

  const handleDeleteSession = (id: string) => {
    setSessions((prev) => {
      const remaining = prev.filter((s) => s.id !== id);
      if (remaining.length === 0) {
        const fresh = createFreshSession();
        setActiveSessionId(fresh.id);
        return [fresh];
      }
      if (id === activeSessionId) {
        setActiveSessionId(remaining[0].id);
      }
      return remaining;
    });
  };

  const handleSaveAsset = (asset: GeneratedAsset) => {
    setAssets((prev) => [asset, ...prev]);
  };

  const handleJumpToStudio = (tab: StudioTab, prefillPrompt?: string) => {
    if (prefillPrompt) {
      setStudioPrefill({ tab, prompt: prefillPrompt });
    }
    setActiveTab(tab);
    setMobileNavOpen(false);
  };

  const handleSendToAnalyze = (
    dataUrl: string,
    mimeType: string,
    name: string
  ) => {
    setIncomingAnalyzeMedia({ dataUrl, mimeType, name });
    setActiveTab("analyze");
    setGalleryOpen(false);
  };

  const handleOpenInEditor = (
    dataUrl: string,
    mimeType: string,
    name: string
  ) => {
    if (dataUrl) {
      setIncomingEditorImage({ dataUrl, mimeType, name });
    }
    setActiveTab("image-editor");
    setGalleryOpen(false);
    setMobileNavOpen(false);
  };

  const activeStudioLabel =
    STUDIO_NAV.find((n) => n.id === activeTab)?.label || "Dialogue";

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#EFEFEC] dark:bg-[#0F1216] border-r border-neutral-200 dark:border-white/8">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 py-4">
        <button
          type="button"
          onClick={() => {
            setActiveTab("dialogue");
            setMobileNavOpen(false);
          }}
          className="inline-flex items-center gap-2.5 text-neutral-900 dark:text-white cursor-pointer"
        >
          <MetisMark className="w-6 h-6" />
          <span className="font-editorial text-xl font-semibold tracking-tight whitespace-nowrap">
            Metis
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          aria-label="Close navigation"
          className="lg:hidden p-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Primary New Session CTA */}
      <div className="px-4 pb-3">
        <button
          type="button"
          onClick={handleNewSession}
          className="w-full py-2.5 px-3.5 rounded-lg border border-neutral-300 dark:border-white/12 bg-white dark:bg-[#161A21] hover:border-amber-600/50 dark:hover:border-[#E5A93B]/50 text-xs font-semibold text-neutral-900 dark:text-white inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4 text-amber-700 dark:text-[#E5A93B]" />
          <span>New Dialogue</span>
        </button>
      </div>

      {/* Scrollable Middle Area: Studios + Recent Dialogues */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        {/* Multimodal Studios Navigation */}
        <nav aria-label="Metis Studios" className="px-3 py-2 space-y-0.5">
          <p className="px-2.5 pb-1.5 text-[11px] font-medium text-neutral-500 dark:text-neutral-500">
            Workspaces
          </p>
          {STUDIO_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const isBlueModule =
              item.id === "resume" ||
              item.id === "medical" ||
              item.id === "documents" ||
              item.id === "music";
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileNavOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? isBlueModule
                      ? "bg-[#1D4ED8]/12 dark:bg-[#1D4ED8]/22 text-[#1D4ED8] dark:text-cyan-200 ring-1 ring-[#1D4ED8]/25 dark:ring-cyan-400/25 shadow-xs"
                      : "bg-white dark:bg-[#1A1F27] text-neutral-900 dark:text-white shadow-xs"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200/50 dark:hover:bg-white/[0.04]"
                }`}
              >
                <span className="inline-flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isBlueModule
                        ? isActive
                          ? "text-[#1D4ED8] dark:text-cyan-300"
                          : "text-[#1D4ED8] dark:text-cyan-400/90"
                        : isActive
                          ? "text-amber-700 dark:text-[#E5A93B]"
                          : ""
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.id === "agent" && memories.length > 0 && (
                  <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                    {memories.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Recent Dialogue History */}
        <div className="px-3 pt-4 pb-3 border-t border-neutral-200/80 dark:border-white/8 mt-2">
          <p className="px-2.5 pb-2 text-[11px] font-medium text-neutral-500 dark:text-neutral-500">
            Recent Dialogues
          </p>
          <div className="space-y-0.5">
            {sessions.map((session) => {
              const selected =
                activeTab === "dialogue" && session.id === activeSession.id;
              return (
                <div
                  key={session.id}
                  className={`group flex items-center gap-1 rounded-lg px-2.5 py-2 transition-colors ${
                    selected
                      ? "bg-neutral-200/70 dark:bg-white/[0.08] text-neutral-900 dark:text-white"
                      : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200/40 dark:hover:bg-white/[0.04]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSessionId(session.id);
                      setActiveTab("dialogue");
                      setMobileNavOpen(false);
                    }}
                    className="flex-1 min-w-0 text-left cursor-pointer"
                  >
                    <p className="text-xs font-medium truncate">
                      {session.title}
                    </p>
                    <p className="text-[11px] text-neutral-500 tabular-nums mt-0.5">
                      {formatTimeAgo(session.updatedAt)}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSession(session.id)}
                    aria-label={`Delete ${session.title}`}
                    className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1 rounded text-neutral-400 hover:text-red-600 dark:hover:text-red-400 transition-opacity cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dedicated Download Android APK Section */}
      <DownloadApkSection />
    </div>
  );

  return (
    <div className="h-[100dvh] w-screen overflow-hidden flex bg-[#F6F6F4] dark:bg-[#0B0D10] text-[#14171D] dark:text-[#F2F3F5]">
      {/* Desktop Left Rail */}
      <aside className="hidden lg:block w-[264px] shrink-0 h-full">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[272px] max-w-[82vw] h-full">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        {/* Clean Top Workspace Bar */}
        <header className="shrink-0 h-14 px-4 sm:px-6 border-b border-neutral-200 dark:border-white/8 flex items-center justify-between gap-4 bg-[#F6F6F4]/90 dark:bg-[#0B0D10]/90 backdrop-blur-sm">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/60 dark:hover:bg-white/10 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="font-editorial font-semibold text-neutral-900 dark:text-white whitespace-nowrap shrink-0">
                Metis
              </span>
              <span
                className="text-neutral-400 dark:text-neutral-600"
                aria-hidden="true"
              >
                /
              </span>
              <span className="text-neutral-600 dark:text-neutral-300 font-medium truncate">
                {activeStudioLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <AndroidServerConfigButton />
            <PWAInstallButton />
            <button
              type="button"
              onClick={() => setGalleryOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#13161B] hover:border-amber-600/40 dark:hover:border-[#E5A93B]/40 text-xs font-medium text-neutral-800 dark:text-neutral-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Archive className="w-3.5 h-3.5 text-amber-700 dark:text-[#E5A93B]" />
              <span>Asset Vault</span>
              {assets.length > 0 && (
                <span className="font-mono text-[11px] text-neutral-500 tabular-nums">
                  {assets.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={
                darkMode ? "Switch to light theme" : "Switch to dark theme"
              }
              className="p-2 rounded-lg border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#13161B] text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              {darkMode ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </header>

        {/* Active Studio Viewport */}
        <main className="flex-1 min-h-0 overflow-hidden">
          {activeTab === "dialogue" && (
            <DialogueStudio
              session={activeSession}
              memories={memories}
              onUpdateSession={handleUpdateActiveSession}
              onAddMemory={handleAddMemory}
              onJumpToStudio={handleJumpToStudio}
              onSaveAsset={handleSaveAsset}
            />
          )}
          {activeTab === "resume" && (
            <Suspense
              fallback={
                <div className="h-full w-full flex flex-col items-center justify-center gap-3 bg-[#F7FAFF] dark:bg-[#070B14] text-slate-600 dark:text-slate-300">
                  <ResumeSparkleIcon className="w-8 h-8 text-[#1D4ED8] dark:text-cyan-400 animate-pulse" />
                  <p className="text-sm font-medium">
                    Loading Metis Resume Studio…
                  </p>
                </div>
              }
            >
              <ResumeStudioModule />
            </Suspense>
          )}
          {activeTab === "music" && (
            <Suspense
              fallback={
                <div className="h-full w-full flex flex-col items-center justify-center gap-3 bg-[#070B14] text-slate-300">
                  <MusicWaveIcon className="w-8 h-8 text-cyan-400 animate-pulse" />
                  <p className="text-sm font-medium">
                    Loading Metis Music Studio…
                  </p>
                </div>
              }
            >
              <MusicStudioModule />
            </Suspense>
          )}
          {activeTab === "documents" && (
            <Suspense
              fallback={
                <div className="h-full w-full flex flex-col items-center justify-center gap-3 bg-[#F7FAFF] dark:bg-[#070B14] text-slate-600 dark:text-slate-300">
                  <DocumentSparkleIcon className="w-8 h-8 text-[#1D4ED8] dark:text-cyan-400 animate-pulse" />
                  <p className="text-sm font-medium">
                    Loading Metis Document Studio…
                  </p>
                </div>
              }
            >
              <DocumentStudioModule sessions={sessions} />
            </Suspense>
          )}
          {activeTab === "medical" && (
            <Suspense
              fallback={
                <div className="h-full w-full flex flex-col items-center justify-center gap-3 bg-[#F8FAFF] dark:bg-[#090D16] text-slate-600 dark:text-slate-300">
                  <MedicalCrossPulseIcon className="w-8 h-8 text-[#1D4ED8] dark:text-cyan-400 animate-pulse" />
                  <p className="text-sm font-medium">
                    Loading Metis Medical Assistance…
                  </p>
                </div>
              }
            >
              <MedicalAssistanceModule />
            </Suspense>
          )}
          {activeTab === "voice" && (
            <LiveVoiceStudio
              memories={memories}
              onAddMemory={handleAddMemory}
              onJumpToStudio={handleJumpToStudio}
            />
          )}
          {activeTab === "agent" && (
            <AgentStudio
              memories={memories}
              onAddMemory={handleAddMemory}
              onReinforceMemory={handleReinforceMemory}
              onDeleteMemory={handleDeleteMemory}
              onClearMemories={handleClearMemories}
              onJumpToStudio={handleJumpToStudio}
            />
          )}
          {activeTab === "research" && <DeepResearchStudio />}
          {activeTab === "search" && (
            <SearchMatchStudio
              memories={memories}
              assets={assets}
              onSendToAnalyze={handleSendToAnalyze}
            />
          )}
          {activeTab === "translate" && <LiveTranslateStudio />}
          {activeTab === "image" && (
            <ImageStudio
              prefillPrompt={
                studioPrefill?.tab === "image"
                  ? studioPrefill.prompt
                  : undefined
              }
              onSaveAsset={handleSaveAsset}
              onSendToAnalyze={handleSendToAnalyze}
              onOpenInEditor={handleOpenInEditor}
            />
          )}
          {activeTab === "image-editor" && (
            <ImageEditorStudio
              incomingImage={incomingEditorImage}
              onClearIncoming={() => setIncomingEditorImage(null)}
              recentImageAssets={assets.filter((a) => a.kind === "image")}
              onSaveAsset={handleSaveAsset}
              onSendToAnalyze={handleSendToAnalyze}
            />
          )}
          {activeTab === "video" && (
            <VideoStudio
              prefillPrompt={
                studioPrefill?.tab === "video"
                  ? studioPrefill.prompt
                  : undefined
              }
              onSaveAsset={handleSaveAsset}
              onSendToAnalyze={handleSendToAnalyze}
            />
          )}
          {activeTab === "audio" && (
            <AudioStudio
              prefillPrompt={
                studioPrefill?.tab === "audio"
                  ? studioPrefill.prompt
                  : undefined
              }
              onSaveAsset={handleSaveAsset}
              onSendToAnalyze={handleSendToAnalyze}
            />
          )}
          {activeTab === "analyze" && (
            <AnalyzeStudio
              incomingMedia={incomingAnalyzeMedia}
              onClearIncoming={() => setIncomingAnalyzeMedia(null)}
              onSaveAsset={handleSaveAsset}
            />
          )}
        </main>
      </div>

      {/* Asset Vault Slide-Over */}
      <StudioGalleryDrawer
        open={galleryOpen}
        assets={assets}
        onClose={() => setGalleryOpen(false)}
        onDelete={(id) =>
          setAssets((prev) => prev.filter((item) => item.id !== id))
        }
        onInspectInAnalyze={(asset) =>
          handleSendToAnalyze(asset.dataUrl, asset.mimeType, asset.title)
        }
        onOpenInEditor={(asset) =>
          handleOpenInEditor(asset.dataUrl, asset.mimeType, asset.title)
        }
      />

      <OfflineIndicator />
    </div>
  );
}
