import {
  AlertCircle,
  Download,
  Image as ImageIcon,
  Loader2,
  RotateCw,
  ScanSearch,
  Sliders,
  Upload,
  Wand2,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { downloadDataUrl, fileToBase64, generateOrEditImage } from "../lib/api";
import { applyAiImageEditRecipe } from "../lib/mediaRenderer";
import { CURATED_STUDIO_VISUALS, type GeneratedAsset } from "../types/metis";

interface ImageStudioProps {
  prefillPrompt?: string;
  onSaveAsset: (asset: GeneratedAsset) => void;
  onSendToAnalyze: (dataUrl: string, mimeType: string, name: string) => void;
}

interface CanvasAdjustments {
  brightness: number;
  contrast: number;
  saturate: number;
  sepia: number;
  grayscale: number;
  rotate: number;
}

const DEFAULT_ADJUSTMENTS: CanvasAdjustments = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  sepia: 0,
  grayscale: 0,
  rotate: 0,
};

const IMAGE_PROMPTS = [
  "Editorial studio product photography of a matte obsidian espresso machine with brushed brass accents on limestone, directional morning sunlight, 85mm lens.",
  "Architectural interior of a quiet Nordic timber library overlooking mist-covered pines at dusk, warm pendant lamps, calm atmospheric depth.",
  "Macro botanical study of silver eucalyptus leaves with fine morning dew drops against dark slate, crisp shallow depth of field.",
  "Isometric technical cutaway illustration of a precision mechanical chronograph watch movement in polished steel and warm gold gears.",
];

export function ImageStudio({
  prefillPrompt,
  onSaveAsset,
  onSendToAnalyze,
}: ImageStudioProps) {
  const [mode, setMode] = useState<"generate" | "edit">("generate");
  const [prompt, setPrompt] = useState(prefillPrompt || "");
  const [model, setModel] = useState<
    "gemini-3.1-flash-lite-image" | "gemini-nano-banana-2.1"
  >("gemini-3.1-flash-lite-image");
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [imageSize, setImageSize] = useState("1K");
  const [sourceImage, setSourceImage] = useState<{
    data: string;
    mimeType: string;
    dataUrl: string;
    name: string;
  } | null>(null);
  const [activeImage, setActiveImage] = useState<{
    dataUrl: string;
    mimeType: string;
    caption?: string;
    interactionId?: string;
    model?: string;
    title: string;
  } | null>(null);
  const [adjustments, setAdjustments] =
    useState<CanvasAdjustments>(DEFAULT_ADJUSTMENTS);
  const [showAdjustPanel, setShowAdjustPanel] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (prefillPrompt) setPrompt(prefillPrompt);
  }, [prefillPrompt]);

  const handleUploadSource = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const base64 = await fileToBase64(file);
    const dataUrl = `data:${file.type || "image/png"};base64,${base64}`;
    setSourceImage({
      data: base64,
      mimeType: file.type || "image/png",
      dataUrl,
      name: file.name,
    });
    setActiveImage({
      dataUrl,
      mimeType: file.type || "image/png",
      title: file.name,
    });
    setAdjustments(DEFAULT_ADJUSTMENTS);
    setMode("edit");
    e.target.value = "";
  };

  const loadSampleIntoCanvas = async (sampleUrl: string, title: string, samplePrompt: string) => {
    try {
      const response = await fetch(sampleUrl);
      const blob = await response.blob();
      const file = new File([blob], `${title.toLowerCase().replace(/\s+/g, "-")}.jpg`, {
        type: blob.type || "image/jpeg",
      });
      const base64 = await fileToBase64(file);
      const dataUrl = `data:${file.type};base64,${base64}`;
      setActiveImage({ dataUrl, mimeType: file.type, title });
      setSourceImage({ data: base64, mimeType: file.type, dataUrl, name: title });
      setPrompt(samplePrompt);
      setAdjustments(DEFAULT_ADJUSTMENTS);
      setShowAdjustPanel(true);
    } catch {
      setActiveImage({ dataUrl: sampleUrl, mimeType: "image/jpeg", title });
    }
  };

  const handleSubmit = async () => {
    if (!prompt.trim() || isLoading) return;
    setIsLoading(true);
    setError(null);

    try {
      let editSource: { data: string; mimeType: string } | undefined;
      let editSourceDataUrl = "";
      if (mode === "edit") {
        if (sourceImage) {
          editSource = {
            data: sourceImage.data,
            mimeType: sourceImage.mimeType,
          };
          editSourceDataUrl = sourceImage.dataUrl;
        } else if (activeImage?.dataUrl.startsWith("data:")) {
          const commaIdx = activeImage.dataUrl.indexOf(",");
          if (commaIdx > 0) {
            editSource = {
              data: activeImage.dataUrl.slice(commaIdx + 1),
              mimeType: activeImage.mimeType || "image/png",
            };
            editSourceDataUrl = activeImage.dataUrl;
          }
        }
      }

      // If editing an SVG canvas, rasterize it to PNG first so multimodal vision inspects clean pixels
      if (editSource && editSource.mimeType.includes("svg") && editSourceDataUrl) {
        const rasterized = await applyAiImageEditRecipe(editSourceDataUrl, {
          filter: {
            brightness: 100,
            contrast: 100,
            saturate: 100,
            sepia: 0,
            grayscale: 0,
            hueRotate: 0,
            vignette: 0,
            tintColor: "#000000",
            tintOpacity: 0,
          },
        });
        const idx = rasterized.dataUrl.indexOf(",");
        editSource = {
          data: idx > 0 ? rasterized.dataUrl.slice(idx + 1) : editSource.data,
          mimeType: "image/png",
        };
        editSourceDataUrl = rasterized.dataUrl;
      }

      const result = await generateOrEditImage({
        prompt: prompt.trim(),
        model,
        aspectRatio,
        imageSize,
        sourceImage: editSource,
      });

      let finalDataUrl = "";
      let finalMime = result.mimeType || "image/png";

      if (result.editRecipe && editSourceDataUrl) {
        const composited = await applyAiImageEditRecipe(
          editSourceDataUrl,
          result.editRecipe
        );
        finalDataUrl = composited.dataUrl;
        finalMime = composited.mimeType;
      } else if (result.imageBase64) {
        finalDataUrl = `data:${finalMime};base64,${result.imageBase64}`;
      } else {
        throw new Error("No image data returned.");
      }

      setActiveImage({
        dataUrl: finalDataUrl,
        mimeType: finalMime,
        caption: result.caption,
        interactionId: result.interactionId,
        model: result.model,
        title: prompt.trim().slice(0, 48),
      });
      setAdjustments(DEFAULT_ADJUSTMENTS);

      onSaveAsset({
        id: crypto.randomUUID(),
        kind: "image",
        title: prompt.trim().slice(0, 48),
        prompt: prompt.trim(),
        dataUrl: finalDataUrl,
        mimeType: finalMime,
        model: result.model,
        createdAt: Date.now(),
        meta: `${aspectRatio} · ${mode === "edit" ? "AI Edit" : "Metis Vision"}`,
        interactionId: result.interactionId,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image request failed.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportAdjustedPng = () => {
    if (!activeImage) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const rad = (adjustments.rotate * Math.PI) / 180;
      const isSwapped = adjustments.rotate % 180 !== 0;
      const canvas = document.createElement("canvas");
      canvas.width = isSwapped ? img.height : img.width;
      canvas.height = isSwapped ? img.width : img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.filter = `brightness(${adjustments.brightness}%) contrast(${adjustments.contrast}%) saturate(${adjustments.saturate}%) sepia(${adjustments.sepia}%) grayscale(${adjustments.grayscale}%)`;
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(rad);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);

      const exported = canvas.toDataURL("image/png");
      downloadDataUrl(exported, `metis-image-${Date.now().toString().slice(-5)}.png`);
    };
    img.src = activeImage.dataUrl;
  };

  const useActiveAsEditSource = () => {
    if (!activeImage) return;
    const commaIdx = activeImage.dataUrl.indexOf(",");
    if (commaIdx < 0) return;
    setSourceImage({
      data: activeImage.dataUrl.slice(commaIdx + 1),
      mimeType: activeImage.mimeType,
      dataUrl: activeImage.dataUrl,
      name: activeImage.title || "Current Canvas",
    });
    setMode("edit");
  };

  const filterCss = `brightness(${adjustments.brightness}%) contrast(${adjustments.contrast}%) saturate(${adjustments.saturate}%) sepia(${adjustments.sepia}%) grayscale(${adjustments.grayscale}%)`;

  return (
    <div className="h-full overflow-y-auto px-4 sm:px-8 py-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6 items-start">
        {/* Left Controls */}
        <section className="rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#13161B] p-5 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-editorial text-xl font-semibold text-neutral-900 dark:text-white">
                Image Studio
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                Synthesize, edit with prompts, or grade directly
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-neutral-100 dark:bg-white/[0.05]">
            <button
              type="button"
              onClick={() => setMode("generate")}
              className={`py-2 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === "generate"
                  ? "bg-white dark:bg-[#1D222B] text-neutral-900 dark:text-white shadow-xs"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
              }`}
            >
              Text to Image
            </button>
            <button
              type="button"
              onClick={() => setMode("edit")}
              className={`py-2 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === "edit"
                  ? "bg-white dark:bg-[#1D222B] text-neutral-900 dark:text-white shadow-xs"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
              }`}
            >
              AI Image Edit
            </button>
          </div>

          {mode === "edit" && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-neutral-700 dark:text-neutral-300">
                  Source Image
                </span>
                {sourceImage && (
                  <button
                    type="button"
                    onClick={() => setSourceImage(null)}
                    className="text-neutral-500 hover:text-red-500 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <input
                ref={uploadRef}
                type="file"
                accept="image/*"
                onChange={handleUploadSource}
                className="hidden"
              />
              {sourceImage ? (
                <div className="relative rounded-lg overflow-hidden border border-neutral-200 dark:border-white/10 h-32 bg-neutral-100 dark:bg-[#0B0D10]">
                  <img
                    src={sourceImage.dataUrl}
                    alt={sourceImage.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => setSourceImage(null)}
                    aria-label="Remove source image"
                    className="absolute top-2 right-2 p-1 rounded-md bg-black/70 text-white hover:bg-black cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => uploadRef.current?.click()}
                  className="w-full py-6 px-4 rounded-lg border border-dashed border-neutral-300 dark:border-white/15 hover:border-amber-600/60 dark:hover:border-[#E5A93B]/60 flex flex-col items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 transition-colors cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Upload a photo to edit or grade</span>
                </button>
              )}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300">
              {mode === "generate" ? "Visual Direction" : "Edit Instruction"}
            </label>
            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                mode === "generate"
                  ? "Describe subject, lighting, lens, materials, and mood..."
                  : "e.g. Shift lighting to golden twilight and add fine coastal mist..."
              }
              className="w-full rounded-lg border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-[#0E1116] p-3 text-sm text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:border-[#E5A93B]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="space-y-1.5">
              <label className="block font-medium text-neutral-600 dark:text-neutral-400">
                Model
              </label>
              <select
                value={model}
                onChange={(e) =>
                  setModel(
                    e.target.value as
                      | "gemini-3.1-flash-lite-image"
                      | "gemini-nano-banana-2.1"
                  )
                }
                className="w-full rounded-lg border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-[#0E1116] px-2.5 py-2 text-neutral-900 dark:text-white focus:outline-none focus:border-[#E5A93B]"
              >
                <option value="gemini-3.1-flash-lite-image">
                  Metis Vision (Fast)
                </option>
                <option value="gemini-nano-banana-2.1">
                  Metis Vision Ultra (4K)
                </option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block font-medium text-neutral-600 dark:text-neutral-400">
                Aspect Ratio
              </label>
              <select
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value)}
                className="w-full rounded-lg border border-neutral-200 dark:border-white/10 bg-neutral-50 dark:bg-[#0E1116] px-2.5 py-2 text-neutral-900 dark:text-white focus:outline-none focus:border-[#E5A93B]"
              >
                <option value="16:9">16:9 Landscape</option>
                <option value="1:1">1:1 Square</option>
                <option value="4:3">4:3 Editorial</option>
                <option value="3:4">3:4 Portrait</option>
                <option value="9:16">9:16 Vertical</option>
              </select>
            </div>
          </div>

          {model === "gemini-nano-banana-2.1" && (
            <div className="space-y-1.5 text-xs">
              <label className="block font-medium text-neutral-600 dark:text-neutral-400">
                Output Resolution
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {["1K", "2K", "4K"].map((res) => (
                  <button
                    key={res}
                    type="button"
                    onClick={() => setImageSize(res)}
                    className={`py-1.5 rounded-lg border text-xs font-mono transition-colors cursor-pointer ${
                      imageSize === res
                        ? "border-amber-600 dark:border-[#E5A93B] bg-amber-600/10 dark:bg-[#E5A93B]/15 text-amber-800 dark:text-[#E5A93B]"
                        : "border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-400"
                    }`}
                  >
                    {res}
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 space-y-2 text-xs text-red-700 dark:text-red-300">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p className="leading-relaxed">{error}</p>
              </div>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isLoading || !prompt.trim()}
                className="text-xs font-semibold text-red-700 dark:text-red-200 underline hover:opacity-80 cursor-pointer"
              >
                Try Again
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading || !prompt.trim()}
            className="w-full py-2.5 px-4 rounded-lg bg-[#D97706] dark:bg-[#E5A93B] text-white dark:text-[#101216] text-sm font-semibold hover:opacity-90 disabled:opacity-40 transition-opacity inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Rendering Canvas...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>
                  {mode === "generate" ? "Generate Image" : "Apply AI Edit"}
                </span>
              </>
            )}
          </button>

          <div className="pt-3 border-t border-neutral-200 dark:border-white/10 space-y-2">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              Craft recipes
            </p>
            <div className="space-y-1.5">
              {IMAGE_PROMPTS.map((recipe) => (
                <button
                  key={recipe}
                  type="button"
                  onClick={() => setPrompt(recipe)}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/[0.04] transition-colors line-clamp-2 cursor-pointer"
                >
                  {recipe}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Right Light-Table Viewport */}
        <section className="space-y-4">
          <div className="rounded-xl border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#13161B] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-neutral-200 dark:border-white/10">
              <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 min-w-0">
                <ImageIcon className="w-4 h-4 shrink-0" />
                <span className="font-medium text-neutral-800 dark:text-neutral-200 truncate">
                  {activeImage ? activeImage.title : "Studio Light-Table"}
                </span>
              </div>

              {activeImage && (
                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setShowAdjustPanel((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      showAdjustPanel
                        ? "bg-amber-600/15 text-amber-800 dark:bg-[#E5A93B]/15 dark:text-[#E5A93B]"
                        : "text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/10"
                    }`}
                  >
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Color Grade</span>
                  </button>
                  <button
                    type="button"
                    onClick={useActiveAsEditSource}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>Iterate Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSendToAnalyze(
                        activeImage.dataUrl,
                        activeImage.mimeType,
                        `${activeImage.title}.png`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ScanSearch className="w-3.5 h-3.5" />
                    <span>Analyze</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportAdjustedPng}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export PNG</span>
                  </button>
                </div>
              )}
            </div>

            <div className="min-h-[420px] sm:min-h-[500px] bg-neutral-100/70 dark:bg-[#0A0C0F] flex items-center justify-center p-6">
              {isLoading ? (
                <div className="text-center space-y-3">
                  <Loader2 className="w-8 h-8 animate-spin text-[#E5A93B] mx-auto" />
                  <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                    Rendering high-resolution visual...
                  </p>
                  <p className="text-xs text-neutral-500">
                    Metis Vision · Aspect: {aspectRatio}
                  </p>
                </div>
              ) : activeImage ? (
                <div className="flex flex-col items-center gap-4 w-full">
                  <img
                    src={activeImage.dataUrl}
                    alt={activeImage.title}
                    referrerPolicy="no-referrer"
                    style={{
                      filter: filterCss,
                      transform: `rotate(${adjustments.rotate}deg)`,
                    }}
                    className="max-h-[480px] max-w-full rounded-lg object-contain transition-transform duration-200"
                  />
                  {activeImage.caption && (
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-xl text-center">
                      {activeImage.caption}
                    </p>
                  )}
                </div>
              ) : (
                <div className="max-w-xl w-full space-y-6 text-center">
                  <div className="space-y-1.5">
                    <p className="font-editorial text-xl text-neutral-800 dark:text-neutral-200">
                      Start from a prompt, upload a photo, or inspect a studio plate
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Select any reference below to test non-destructive color
                      grading, rotation, PNG export, or AI editing immediately.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                    {CURATED_STUDIO_VISUALS.map((vis) => (
                      <button
                        key={vis.title}
                        type="button"
                        onClick={() =>
                          loadSampleIntoCanvas(vis.imageUrl, vis.title, vis.prompt)
                        }
                        className="group rounded-lg overflow-hidden border border-neutral-200 dark:border-white/10 bg-white dark:bg-[#14181F] hover:border-amber-600/50 dark:hover:border-[#E5A93B]/50 transition-colors cursor-pointer"
                      >
                        <div className="aspect-[4/3] overflow-hidden">
                          <img
                            src={vis.imageUrl}
                            alt={vis.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                          />
                        </div>
                        <div className="p-2.5">
                          <p className="text-xs font-medium text-neutral-800 dark:text-neutral-200 truncate">
                            {vis.title}
                          </p>
                          <p className="text-[11px] text-neutral-500 truncate">
                            Load on light-table
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Non-destructive Studio Color Grading Bar */}
            {activeImage && showAdjustPanel && (
              <div className="p-5 border-t border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-[#0F1217] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                    Non-Destructive Studio Grading
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setAdjustments((prev) => ({
                          ...prev,
                          rotate: (prev.rotate + 90) % 360,
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>Rotate 90°</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdjustments(DEFAULT_ADJUSTMENTS)}
                      className="text-xs text-amber-700 dark:text-[#E5A93B] hover:underline cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-xs">
                  {(
                    [
                      { key: "brightness", label: "Exposure", min: 50, max: 160 },
                      { key: "contrast", label: "Contrast", min: 50, max: 180 },
                      { key: "saturate", label: "Saturation", min: 0, max: 200 },
                      { key: "sepia", label: "Warmth", min: 0, max: 100 },
                      { key: "grayscale", label: "Monochrome", min: 0, max: 100 },
                    ] as const
                  ).map((slider) => (
                    <label key={slider.key} className="space-y-1.5">
                      <div className="flex items-center justify-between text-neutral-600 dark:text-neutral-400">
                        <span>{slider.label}</span>
                        <span className="font-mono tabular-nums text-[11px]">
                          {adjustments[slider.key]}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={slider.min}
                        max={slider.max}
                        value={adjustments[slider.key]}
                        onChange={(e) =>
                          setAdjustments((prev) => ({
                            ...prev,
                            [slider.key]: Number(e.target.value),
                          }))
                        }
                        className="w-full accent-[#E5A93B]"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
