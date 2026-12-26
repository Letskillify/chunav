import axios from "axios";
import imageCompression from "browser-image-compression";
import { getFirebaseAuth } from "../Firebase.js";
import {
  ALLOWED_IMAGE_MIME_TYPES,
  CLOUDINARY_CONFIG,
  IMAGE_CONTEXT_PRESETS,
  VIDEO_CONFIG,
} from "../config/mediaConfig.js";
import {
  buildBlurPlaceholderUrl,
  buildImageSrcSet,
  buildOptimizedImageUrl,
  buildOptimizedVideoUrl,
  buildVideoPosterUrl,
} from "./cloudinaryUrl.js";

export {
  buildBlurPlaceholderUrl,
  buildImageSrcSet,
  buildOptimizedImageUrl,
  buildOptimizedVideoUrl,
  buildVideoPosterUrl,
};

// Session deduplication registries to block accidental duplicate uploads
const inFlightUploads = new Map();
const completedUploadRegistry = new Map();

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, idx);
  return `${value >= 10 || idx === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[idx]}`;
}

export function getFileFingerprint(file, context = "product") {
  if (!file) return "";
  return `${context}::${file.name}::${file.size}::${file.lastModified}::${file.type}`;
}

export function clearUploadedFingerprint(fingerprint) {
  if (fingerprint) {
    completedUploadRegistry.delete(fingerprint);
  }
}

/**
 * Reads natural pixel dimensions of an image File/Blob without upscaling.
 */
export function getImageDimensions(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const dims = { width: img.naturalWidth, height: img.naturalHeight };
      URL.revokeObjectURL(objectUrl);
      resolve(dims);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("इमेज के डाइमेंशन पढ़ने में त्रुटि हुई।"));
    };
    img.src = objectUrl;
  });
}

/**
 * Checks whether a PNG image contains non-opaque (transparent) pixels.
 */
async function detectImageAlpha(file) {
  if (!file || file.type !== "image/png") return false;
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = objectUrl;
    });

    const sampleSize = 96;
    const canvas = document.createElement("canvas");
    const scale = Math.min(1, sampleSize / Math.max(img.naturalWidth, img.naturalHeight));
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return false;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);

    for (let i = 3; i < data.length; i += 4) {
      if (data[i] < 250) {
        return true;
      }
    }
    return false;
  } catch {
    return false;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

/**
 * Compresses and converts supported images (JPEG, PNG, WebP) to optimized WebP
 * in the browser before Cloudinary upload.
 * - Preserves aspect ratio & PNG transparency
 * - Strips EXIF/metadata
 * - Never upscales smaller images
 * - Enforces configurable max dimension (default 2000px for products) and quality (75-82%)
 */
export async function compressImage(file, options = {}) {
  const context = options.context || "product";
  const preset = IMAGE_CONTEXT_PRESETS[context] || IMAGE_CONTEXT_PRESETS.product;

  if (!file) {
    throw new Error("कोई इमेज फाइल चयनित नहीं है।");
  }

  if (!ALLOWED_IMAGE_MIME_TYPES.includes(file.type)) {
    throw new Error("केवल JPG, PNG, या WebP इमेज फाइलें अपलोड कर सकते हैं।");
  }

  const maxInputBytes = (options.maxFileSizeMB ?? preset.maxFileSizeMB) * 1024 * 1024;
  if (file.size > maxInputBytes) {
    throw new Error(
      `इमेज फाइल साइज़ ${options.maxFileSizeMB ?? preset.maxFileSizeMB}MB से कम होना चाहिए।`
    );
  }

  const originalDimensions = await getImageDimensions(file);
  const minWidth = options.minWidth ?? preset.minWidth ?? 0;
  const minHeight = options.minHeight ?? preset.minHeight ?? 0;
  if (originalDimensions.width < minWidth || originalDimensions.height < minHeight) {
    throw new Error(
      `इमेज का न्यूनतम साइज़ ${minWidth}×${minHeight}px होना आवश्यक है (चयनित: ${originalDimensions.width}×${originalDimensions.height}px)।`
    );
  }

  const maxDimension = options.maxDimension ?? preset.maxDimension;
  const longestSide = Math.max(originalDimensions.width, originalDimensions.height);
  // Never upscale smaller images
  const targetMaxSide = Math.min(maxDimension, longestSide);
  const quality = options.quality ?? preset.quality ?? 0.8;
  const targetFormat = options.targetFormat ?? preset.targetFormat ?? "image/webp";
  const hasAlpha = await detectImageAlpha(file);

  const compressionOptions = {
    maxSizeMB: options.maxOptimizedSizeMB ?? preset.maxOptimizedSizeMB ?? 1.5,
    maxWidthOrHeight: targetMaxSide,
    useWebWorker: true,
    initialQuality: hasAlpha ? Math.max(quality, 0.82) : quality,
    fileType: targetFormat,
    preserveExif: false,
    alwaysKeepResolution: longestSide <= maxDimension,
  };

  let compressedBlob = await imageCompression(file, compressionOptions);

  // If re-encoding a small already-optimized WebP increased bytes without resizing, keep the smaller WebP
  if (
    file.type === "image/webp" &&
    longestSide <= maxDimension &&
    compressedBlob.size > file.size
  ) {
    compressedBlob = file;
  }

  const baseName = file.name.replace(/\.[^.]+$/, "");
  const outExt = compressedBlob.type === "image/png" ? "png" : "webp";
  const compressedFile = new File([compressedBlob], `${baseName}.${outExt}`, {
    type: compressedBlob.type || targetFormat,
    lastModified: Date.now(),
  });

  const compressedDimensions = await getImageDimensions(compressedFile);
  const originalSize = file.size;
  const compressedSize = compressedFile.size;
  const compressionPercentage =
    originalSize > 0
      ? Math.max(0, Math.round(((originalSize - compressedSize) / originalSize) * 100))
      : 0;

  return {
    file: compressedFile,
    originalSize,
    compressedSize,
    compressionPercentage,
    originalDimensions,
    compressedDimensions,
    format: compressedFile.type,
    hasAlpha,
    metadataStripped: true,
  };
}

/**
 * Generates an optimized WebP thumbnail (150-250px) from an image or video File.
 */
export async function generateThumbnail(file, options = {}) {
  if (!file) throw new Error("थंबनेल बनाने के लिए फाइल आवश्यक है।");

  if (file.type.startsWith("video/")) {
    return generateVideoThumbnail(file, options);
  }

  const maxDim = Math.min(250, Math.max(150, options.maxDimension ?? 220));
  const dims = await getImageDimensions(file);
  const longestSide = Math.max(dims.width, dims.height);
  const targetSide = Math.min(maxDim, longestSide);

  const thumbBlob = await imageCompression(file, {
    maxSizeMB: 0.12,
    maxWidthOrHeight: targetSide,
    useWebWorker: true,
    initialQuality: options.quality ?? 0.76,
    fileType: "image/webp",
    preserveExif: false,
  });

  const baseName = file.name.replace(/\.[^.]+$/, "");
  const thumbFile = new File([thumbBlob], `${baseName}-thumb.webp`, {
    type: "image/webp",
    lastModified: Date.now(),
  });
  const thumbDims = await getImageDimensions(thumbFile);

  return {
    file: thumbFile,
    width: thumbDims.width,
    height: thumbDims.height,
    size: thumbFile.size,
  };
}

function getVideoMetadata(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const video = document.createElement("video");
    video.preload = "metadata";
    video.muted = true;
    video.playsInline = true;

    video.onloadedmetadata = () => {
      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      const width = video.videoWidth || 0;
      const height = video.videoHeight || 0;
      const estimatedBitrateKbps =
        duration > 0 ? Math.round((file.size * 8) / duration / 1000) : 0;
      URL.revokeObjectURL(objectUrl);
      resolve({ width, height, duration, estimatedBitrateKbps, size: file.size });
    };

    video.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("वीडियो मेटाडेटा पढ़ने में त्रुटि हुई। कृपया वैध MP4/WebM/MOV फाइल चुनें।"));
    };

    video.src = objectUrl;
  });
}

function generateVideoThumbnail(file, options = {}) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const video = document.createElement("video");
    video.preload = "auto";
    video.muted = true;
    video.playsInline = true;

    const cleanup = () => URL.revokeObjectURL(objectUrl);

    video.onloadeddata = () => {
      const seekTime =
        Number.isFinite(video.duration) && video.duration > 0.4
          ? Math.min(0.5, video.duration * 0.15)
          : 0;
      video.currentTime = seekTime;
    };

    video.onseeked = () => {
      try {
        const vw = video.videoWidth || 640;
        const vh = video.videoHeight || 360;
        const maxWidth = options.width ?? VIDEO_CONFIG.thumbnailWidth ?? 640;
        const scale = Math.min(1, maxWidth / vw);
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(vw * scale));
        canvas.height = Math.max(1, Math.round(vh * scale));

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          cleanup();
          reject(new Error("वीडियो थंबनेल कैनवास उपलब्ध नहीं है।"));
          return;
        }

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(
          (blob) => {
            cleanup();
            if (!blob) {
              reject(new Error("वीडियो थंबनेल जनरेट नहीं हो सका।"));
              return;
            }
            const baseName = file.name.replace(/\.[^.]+$/, "");
            const thumbFile = new File([blob], `${baseName}-poster.webp`, {
              type: "image/webp",
              lastModified: Date.now(),
            });
            resolve({
              file: thumbFile,
              width: canvas.width,
              height: canvas.height,
              size: thumbFile.size,
            });
          },
          "image/webp",
          0.78
        );
      } catch (err) {
        cleanup();
        reject(err);
      }
    };

    video.onerror = () => {
      cleanup();
      reject(new Error("वीडियो से पोस्टर थंबनेल नहीं बन सका।"));
    };

    video.src = objectUrl;
  });
}

/**
 * Evaluates and prepares a video for Cloudinary upload without forcing heavy FFmpeg WASM
 * in the browser.
 * - Validates format, size, and resolution
 * - Generates an optimized WebP video poster thumbnail
 * - Never silently treats unoptimized large video as compressed; returns explicit warning
 *   when browser transcoding is skipped and Cloudinary 720p H.264 server delivery is applied.
 */
export async function optimizeVideo(file, options = {}) {
  if (!file) {
    throw new Error("कोई वीडियो फाइल चयनित नहीं है।");
  }

  if (!VIDEO_CONFIG.allowedMimeTypes.includes(file.type)) {
    throw new Error("केवल MP4, WebM, या MOV वीडियो फाइलें समर्थित हैं।");
  }

  const maxSizeMB = options.maxFileSizeMB ?? VIDEO_CONFIG.maxFileSizeMB;
  if (file.size > maxSizeMB * 1024 * 1024) {
    throw new Error(`वीडियो फाइल साइज़ ${maxSizeMB}MB से कम होना चाहिए।`);
  }

  const metadata = await getVideoMetadata(file);
  let thumbnail = null;
  try {
    thumbnail = await generateVideoThumbnail(file, options);
  } catch {
    thumbnail = null;
  }

  const isWithin720p =
    metadata.width <= VIDEO_CONFIG.targetMaxWidth &&
    metadata.height <= VIDEO_CONFIG.targetMaxHeight;
  const isAlreadyOptimalMp4 =
    file.type === "video/mp4" &&
    isWithin720p &&
    metadata.estimatedBitrateKbps <= VIDEO_CONFIG.targetBitrateKbps * 1.25 &&
    file.size <= VIDEO_CONFIG.browserOptimizeMaxSizeMB * 1024 * 1024;

  let warning = null;
  let optimizationMode = "already-optimized-720p";

  if (!isAlreadyOptimalMp4) {
    optimizationMode = "cloudinary-server-side-720p";
    const reasons = [];
    if (!isWithin720p) {
      reasons.push(`${metadata.width}×${metadata.height}px (> 720p)`);
    }
    if (file.type !== "video/mp4") {
      reasons.push(`फॉर्मेट ${file.type.replace("video/", "").toUpperCase()} (MP4/H.264 नहीं)`);
    }
    if (metadata.estimatedBitrateKbps > VIDEO_CONFIG.targetBitrateKbps * 1.25) {
      reasons.push(`बिटरेट ~${metadata.estimatedBitrateKbps} kbps`);
    }
    if (file.size > VIDEO_CONFIG.browserOptimizeMaxSizeMB * 1024 * 1024) {
      reasons.push(`फाइल साइज़ ${formatBytes(file.size)}`);
    }

    warning =
      `ब्राउज़र RAM/CPU सुरक्षित रखने के लिए क्लाइंट-साइड वीडियो ट्रांसकोडिंग नहीं की गई (${reasons.join(", ")})। ` +
      `वेबसाइट पर डिलीवरी के लिए Cloudinary सर्वर-साइड H.264 720p (w_1280,c_limit,q_auto) और पोस्टर थंबनेल लागू किया जाएगा।`;
  }

  return {
    file,
    metadata,
    thumbnail,
    originalSize: file.size,
    compressedSize: file.size,
    compressionPercentage: 0,
    optimizedInBrowser: isAlreadyOptimalMp4,
    requiresServerProcessing: !isAlreadyOptimalMp4,
    optimizationMode,
    warning,
  };
}

async function fetchSignedUploadPayload({ resourceType, context, folder, file }) {
  if (!CLOUDINARY_CONFIG.signedEndpoint) return null;

  const auth = await getFirebaseAuth();
  const idToken = auth.currentUser ? await auth.currentUser.getIdToken() : "";
  if (!idToken) {
    throw new Error("हस्ताक्षरित अपलोड के लिए एडमिन लॉगिन आवश्यक है।");
  }

  try {
    const response = await axios.post(
      CLOUDINARY_CONFIG.signedEndpoint,
      {
        resourceType,
        context,
        folder,
        mimeType: file?.type || "",
        fileSize: file?.size || 0,
      },
      {
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      }
    );
    return response.data;
  } catch (err) {
    const status = err?.response?.status;
    // Never bypass explicit authentication/authorization rejections
    if (status === 401 || status === 403 || status === 400) {
      throw new Error(err?.response?.data?.error || "अधिकृत अपलोड अनुमति अस्वीकृत।");
    }
    // In local Vite dev where /api serverless isn't mounted (404/503), allow fallback unless strictSigned is enabled
    if (!CLOUDINARY_CONFIG.strictSigned && (status === 404 || status === 503 || !status)) {
      return null;
    }
    throw err;
  }
}

async function postToCloudinary({ file, resourceType, context, folder, onUploadProgress }) {
  const endpoint =
    resourceType === "video"
      ? CLOUDINARY_CONFIG.videoUploadUrl
      : CLOUDINARY_CONFIG.imageUploadUrl;

  const formData = new FormData();
  formData.append("file", file);

  const signedPayload = await fetchSignedUploadPayload({ resourceType, context, folder, file });
  let uploadMode = "unsigned-preset";

  if (signedPayload && signedPayload.signature) {
    uploadMode = "signed";
    formData.append("api_key", signedPayload.apiKey);
    formData.append("timestamp", String(signedPayload.timestamp));
    formData.append("signature", signedPayload.signature);
    if (signedPayload.allowedFormats) {
      formData.append("allowed_formats", signedPayload.allowedFormats);
    }
    if (signedPayload.eager) {
      formData.append("eager", signedPayload.eager);
    }
    if (signedPayload.eagerAsync) {
      formData.append("eager_async", signedPayload.eagerAsync);
    }
    if (signedPayload.folder || folder) {
      formData.append("folder", signedPayload.folder || folder);
    }
  } else {
    if (!CLOUDINARY_CONFIG.uploadPreset) {
      throw new Error("हस्ताक्षरित अपलोड सर्वर उपलब्ध नहीं है और VITE_CLOUDINARY_UPLOAD_PRESET सेट नहीं है।");
    }
    formData.append("upload_preset", CLOUDINARY_CONFIG.uploadPreset);
    if (folder) {
      formData.append("folder", folder);
    }
  }

  const response = await axios.post(endpoint, formData, {
    onUploadProgress: (progressEvent) => {
      if (progressEvent.total && typeof onUploadProgress === "function") {
        const pct = Math.min(99, Math.round((progressEvent.loaded * 100) / progressEvent.total));
        onUploadProgress(pct);
      }
    },
  });

  return { ...response.data, _uploadMode: uploadMode };
}

/**
 * End-to-end media optimization and Cloudinary upload pipeline:
 * 1. Prevents accidental duplicate uploads via fingerprint registry
 * 2. Compresses images (WebP, <=2000px, alpha preserved, EXIF stripped) or prepares videos (720p H.264 delivery + poster)
 * 3. Generates thumbnails for listings/posters when configured
 * 4. Uploads cleanly via preset or optional signed endpoint (never exposing API secret)
 */
export async function uploadOptimizedMedia(file, options = {}) {
  const context = options.context || "product";
  const fingerprint = getFileFingerprint(file, context);

  if (!options.allowDuplicate) {
    if (inFlightUploads.has(fingerprint)) {
      return inFlightUploads.get(fingerprint);
    }
    if (completedUploadRegistry.has(fingerprint)) {
      throw new Error(`यह फाइल ("${file.name}") पहले ही अपलोड की जा चुकी है।`);
    }
  }

  const runUpload = async () => {
    const isVideo = file.type.startsWith("video/");
    const onProgress = options.onProgress;
    const onStageChange = options.onStageChange;

    if (isVideo) {
      onStageChange?.("optimizing");
      onProgress?.(10);

      const videoResult = await optimizeVideo(file, options);
      if (videoResult.warning) {
        options.onWarning?.(videoResult.warning);
      }

      let thumbnailUrl = "";
      if (videoResult.thumbnail?.file) {
        onStageChange?.("thumbnail");
        onProgress?.(25);
        try {
          const thumbData = await postToCloudinary({
            file: videoResult.thumbnail.file,
            resourceType: "image",
            context: "thumbnail",
            folder: IMAGE_CONTEXT_PRESETS.thumbnail.folder,
          });
          thumbnailUrl = buildOptimizedImageUrl(thumbData.secure_url, {
            width: VIDEO_CONFIG.thumbnailWidth,
          });
        } catch {
          thumbnailUrl = "";
        }
      }

      onStageChange?.("uploading");
      const uploadedVideo = await postToCloudinary({
        file: videoResult.file,
        resourceType: "video",
        context,
        folder: options.folder || VIDEO_CONFIG.folder,
        onUploadProgress: (pct) => onProgress?.(25 + Math.round(pct * 0.75)),
      });

      const secureUrl = uploadedVideo.secure_url;
      const optimizedDeliveryUrl = buildOptimizedVideoUrl(secureUrl);
      const posterUrl = thumbnailUrl || buildVideoPosterUrl(secureUrl);

      const result = {
        secureUrl,
        optimizedDeliveryUrl,
        thumbnailUrl: posterUrl,
        publicId: uploadedVideo.public_id,
        resourceType: "video",
        originalSize: videoResult.originalSize,
        compressedSize: videoResult.compressedSize,
        compressionPercentage: videoResult.compressionPercentage,
        width: uploadedVideo.width || videoResult.metadata.width,
        height: uploadedVideo.height || videoResult.metadata.height,
        duration: uploadedVideo.duration || videoResult.metadata.duration,
        format: uploadedVideo.format || "mp4",
        warning: videoResult.warning,
        optimizationMode: videoResult.optimizationMode,
        fingerprint,
      };

      onProgress?.(100);
      onStageChange?.("done");
      completedUploadRegistry.set(fingerprint, result);
      return result;
    }

    // Image upload pipeline
    onStageChange?.("optimizing");
    onProgress?.(15);

    const preset = IMAGE_CONTEXT_PRESETS[context] || IMAGE_CONTEXT_PRESETS.product;
    const compressed = await compressImage(file, { ...options, context });

    let thumbnailUrl = "";
    const shouldGenerateThumb =
      options.generateThumbnail !== undefined
        ? options.generateThumbnail
        : preset.generateThumbnail;

    if (shouldGenerateThumb) {
      onStageChange?.("thumbnail");
      onProgress?.(35);
      try {
        const thumb = await generateThumbnail(compressed.file, {
          maxDimension: preset.thumbnailWidth || 220,
        });
        const thumbUpload = await postToCloudinary({
          file: thumb.file,
          resourceType: "image",
          context: "thumbnail",
          folder: IMAGE_CONTEXT_PRESETS.thumbnail.folder,
        });
        thumbnailUrl = buildOptimizedImageUrl(thumbUpload.secure_url, { variant: "thumbnail" });
      } catch {
        thumbnailUrl = "";
      }
    }

    onStageChange?.("uploading");
    const uploaded = await postToCloudinary({
      file: compressed.file,
      resourceType: "image",
      context,
      folder: options.folder || preset.folder,
      onUploadProgress: (pct) => onProgress?.(35 + Math.round(pct * 0.65)),
    });

    const secureUrl = uploaded.secure_url;
    const optimizedDeliveryUrl = buildOptimizedImageUrl(secureUrl, {
      width: options.deliveryWidth || 800,
    });

    const result = {
      secureUrl,
      optimizedDeliveryUrl,
      thumbnailUrl: thumbnailUrl || buildOptimizedImageUrl(secureUrl, { variant: "thumbnail" }),
      publicId: uploaded.public_id,
      resourceType: "image",
      originalSize: compressed.originalSize,
      compressedSize: compressed.compressedSize,
      compressionPercentage: compressed.compressionPercentage,
      width: uploaded.width || compressed.compressedDimensions.width,
      height: uploaded.height || compressed.compressedDimensions.height,
      format: uploaded.format || "webp",
      hasAlpha: compressed.hasAlpha,
      metadataStripped: true,
      warning: null,
      optimizationMode: "browser-webp",
      fingerprint,
    };

    onProgress?.(100);
    onStageChange?.("done");
    completedUploadRegistry.set(fingerprint, result);
    return result;
  };

  const promise = runUpload().finally(() => {
    inFlightUploads.delete(fingerprint);
  });

  inFlightUploads.set(fingerprint, promise);
  return promise;
}
