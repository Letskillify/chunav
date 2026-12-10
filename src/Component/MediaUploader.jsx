import React, { useId, useState } from "react";
import {
  FiAlertTriangle,
  FiCheckCircle,
  FiFilm,
  FiImage,
  FiLoader,
  FiUploadCloud,
  FiXCircle,
} from "react-icons/fi";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  IMAGE_CONTEXT_PRESETS,
  VIDEO_CONFIG,
} from "../config/mediaConfig";
import {
  formatBytes,
  getFileFingerprint,
  uploadOptimizedMedia,
} from "../utils/mediaOptimizer";

/**
 * Reusable Admin MediaUploader:
 * - Supports image, video, or both across all Admin Panel sections
 * - Compresses images to WebP in browser (preserving PNG alpha, stripping EXIF, never upscaling)
 * - Validates file types, dimensions, max file size, and blocks duplicate uploads
 * - Shows original size, compressed size, compression %, optimization status, progress & warnings
 */
const MediaUploader = ({
  context = "product",
  acceptType = "image", // "image" | "video" | "both"
  multiple = false,
  label = "मीडिया अपलोड करें",
  helperText,
  disabled = false,
  existingFingerprints = [],
  onUploadComplete,
  onError,
}) => {
  const inputId = useId();
  const [items, setItems] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isBusy, setIsBusy] = useState(false);

  const preset = IMAGE_CONTEXT_PRESETS[context] || IMAGE_CONTEXT_PRESETS.product;
  const acceptAttr =
    acceptType === "video"
      ? "video/mp4,video/webm,video/quicktime,video/x-m4v"
      : acceptType === "both"
      ? "image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"
      : "image/jpeg,image/png,image/webp";

  const updateItem = (id, patch) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const validateBeforePipeline = (file, seenInBatch) => {
    const isVideo = file.type.startsWith("video/");
    const isImage = file.type.startsWith("image/");

    if (acceptType === "image" && !isImage) {
      return "केवल इमेज फाइलें (JPG, PNG, WebP) अपलोड कर सकते हैं।";
    }
    if (acceptType === "video" && !isVideo) {
      return "केवल वीडियो फाइलें (MP4, WebM, MOV) अपलोड कर सकते हैं।";
    }
    if (!isImage && !isVideo) {
      return "असमर्थित फाइल प्रकार।";
    }

    if (isImage && !ALLOWED_IMAGE_MIME_TYPES.includes(file.type)) {
      return "केवल JPG, PNG, या WebP इमेज समर्थित हैं।";
    }
    if (isVideo && !VIDEO_CONFIG.allowedMimeTypes.includes(file.type)) {
      return "केवल MP4, WebM, या MOV वीडियो समर्थित हैं।";
    }

    const maxBytes = isVideo
      ? VIDEO_CONFIG.maxFileSizeMB * 1024 * 1024
      : (preset.maxFileSizeMB || 15) * 1024 * 1024;
    if (file.size > maxBytes) {
      return `फाइल साइज़ ${
        isVideo ? VIDEO_CONFIG.maxFileSizeMB : preset.maxFileSizeMB
      }MB से कम होना चाहिए।`;
    }

    const fp = getFileFingerprint(file, context);
    if (seenInBatch.has(fp) || existingFingerprints.includes(fp)) {
      return `डुप्लिकेट फाइल रोकी गई: "${file.name}" पहले से चयनित/अपलोड है।`;
    }
    seenInBatch.add(fp);
    return null;
  };

  const processFiles = async (fileList) => {
    if (!fileList || fileList.length === 0 || disabled || isBusy) return;

    const selected = multiple ? Array.from(fileList) : [fileList[0]];
    const seenInBatch = new Set();
    const preparedItems = selected.map((file, idx) => {
      const validationError = validateBeforePipeline(file, seenInBatch);
      return {
        id: `${Date.now()}-${idx}-${file.name}`,
        file,
        name: file.name,
        isVideo: file.type.startsWith("video/"),
        originalSize: file.size,
        compressedSize: null,
        compressionPercentage: null,
        progress: 0,
        stage: validationError ? "error" : "queued",
        warning: null,
        error: validationError,
      };
    });

    setItems(preparedItems);

    const validItems = preparedItems.filter((it) => !it.error);
    const invalidMessages = preparedItems.filter((it) => it.error).map((it) => it.error);
    if (invalidMessages.length > 0) {
      onError?.(invalidMessages[0]);
    }
    if (validItems.length === 0) return;

    setIsBusy(true);
    const completedResults = [];

    for (const item of validItems) {
      try {
        const result = await uploadOptimizedMedia(item.file, {
          context,
          onStageChange: (stage) => updateItem(item.id, { stage }),
          onProgress: (progress) => updateItem(item.id, { progress }),
          onWarning: (warning) => updateItem(item.id, { warning }),
        });

        updateItem(item.id, {
          stage: "done",
          progress: 100,
          compressedSize: result.compressedSize,
          compressionPercentage: result.compressionPercentage,
          warning: result.warning,
          dimensions: result.width && result.height ? `${result.width}×${result.height}` : null,
          format: result.format,
        });
        completedResults.push(result);
      } catch (err) {
        const msg = err?.message || "अपलोड असफल रहा";
        updateItem(item.id, { stage: "error", error: msg });
        onError?.(msg);
      }
    }

    setIsBusy(false);
    if (completedResults.length > 0) {
      onUploadComplete?.(completedResults);
    }
  };

  const renderStageLabel = (item) => {
    switch (item.stage) {
      case "optimizing":
        return item.isVideo ? "वीडियो जांच व थंबनेल..." : "WebP में संपीड़ित हो रहा है...";
      case "thumbnail":
        return "थंबनेल तैयार हो रहा है...";
      case "uploading":
        return `Cloudinary पर अपलोड (${item.progress}%)`;
      case "done":
        return item.warning ? "अपलोड पूर्ण (चेतावनी सहित)" : "अनुकूलित व अपलोड पूर्ण";
      case "error":
        return item.error || "त्रुटि";
      default:
        return "प्रतीक्षा में...";
    }
  };

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled && !isBusy) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (!disabled && !isBusy) {
            processFiles(e.dataTransfer.files);
          }
        }}
        className={`border-2 border-dashed rounded-2xl p-5 text-center transition ${
          isDragging
            ? "border-[#FF5A00] bg-orange-50/70"
            : "border-gray-200 bg-[#FDFBF7] hover:border-[#FF5A00]"
        } ${disabled || isBusy ? "opacity-60 pointer-events-none" : ""}`}
      >
        <input
          id={inputId}
          type="file"
          accept={acceptAttr}
          multiple={multiple}
          disabled={disabled || isBusy}
          className="hidden"
          onChange={(e) => {
            processFiles(e.target.files);
            e.target.value = "";
          }}
        />

        <label
          htmlFor={inputId}
          className="cursor-pointer flex flex-col items-center justify-center"
        >
          <FiUploadCloud size={30} className="text-[#FF5A00] mb-2" />
          <span className="text-sm font-black text-[#0A2D62]">{label}</span>
          <span className="text-xs text-gray-500 mt-1 font-medium">
            {helperText ||
              (acceptType === "video"
                ? `MP4 / WebM / MOV • अधिकतम ${VIDEO_CONFIG.maxFileSizeMB}MB • 720p H.264 ऑप्टिमाइज़्ड डिलीवरी`
                : `JPG / PNG / WebP • स्वतः WebP संपीड़न (अधिकतम ${preset.maxDimension}px, ${Math.round(
                    preset.quality * 100
                  )}% क्वालिटी)`)}
          </span>
        </label>
      </div>

      {/* Per-file Optimization & Upload Telemetry */}
      {items.length > 0 && (
        <div className="space-y-2.5">
          {items.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl border p-3 text-xs ${
                item.stage === "error"
                  ? "bg-red-50 border-red-200"
                  : item.warning
                  ? "bg-amber-50 border-amber-200"
                  : "bg-white border-gray-200"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  {item.isVideo ? (
                    <FiFilm className="text-[#0A2D62] shrink-0" size={15} />
                  ) : (
                    <FiImage className="text-[#FF5A00] shrink-0" size={15} />
                  )}
                  <span className="font-bold text-[#0A2D62] truncate max-w-[200px]">
                    {item.name}
                  </span>
                  {item.dimensions && (
                    <span className="text-[10px] font-semibold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                      {item.dimensions}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-gray-500 font-semibold">
                    मूल: <strong className="text-gray-800">{formatBytes(item.originalSize)}</strong>
                  </span>
                  {item.compressedSize !== null && (
                    <>
                      <span className="text-gray-400">→</span>
                      <span className="text-gray-500 font-semibold">
                        अपलोड:{" "}
                        <strong className="text-[#118C4F]">
                          {formatBytes(item.compressedSize)}
                        </strong>
                      </span>
                      {item.compressionPercentage > 0 && (
                        <span className="bg-green-100 text-[#118C4F] font-black px-2 py-0.5 rounded-full text-[10px]">
                          -{item.compressionPercentage}% बचत
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Progress & Status Row */}
              <div className="mt-2">
                <div className="flex items-center justify-between text-[11px] font-bold mb-1">
                  <span className="flex items-center gap-1.5">
                    {item.stage === "done" && !item.warning && (
                      <FiCheckCircle className="text-[#118C4F]" size={13} />
                    )}
                    {item.stage === "done" && item.warning && (
                      <FiAlertTriangle className="text-amber-600" size={13} />
                    )}
                    {item.stage === "error" && (
                      <FiXCircle className="text-red-600" size={13} />
                    )}
                    {item.stage !== "done" && item.stage !== "error" && (
                      <FiLoader className="text-[#FF5A00] animate-spin" size={13} />
                    )}
                    <span
                      className={
                        item.stage === "error"
                          ? "text-red-700"
                          : item.warning
                          ? "text-amber-800"
                          : "text-gray-700"
                      }
                    >
                      {renderStageLabel(item)}
                    </span>
                  </span>
                  <span className="text-gray-500">{item.progress}%</span>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      item.stage === "error"
                        ? "bg-red-500"
                        : item.stage === "done"
                        ? "bg-[#118C4F]"
                        : "bg-[#FF5A00]"
                    }`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>

              {item.warning && (
                <div className="mt-2 flex items-start gap-1.5 text-[11px] font-semibold text-amber-800 bg-amber-100/70 rounded-lg p-2">
                  <FiAlertTriangle className="shrink-0 mt-0.5" size={13} />
                  <span>{item.warning}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MediaUploader;
