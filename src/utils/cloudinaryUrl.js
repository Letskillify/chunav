import {
  CLOUDINARY_CONFIG,
  DEFAULT_RESPONSIVE_WIDTHS,
  DELIVERY_VARIANTS,
  VIDEO_CONFIG,
} from "../config/mediaConfig.js";

const CLOUDINARY_HOST_RE = /^https?:\/\/res\.cloudinary\.com\/([^/]+)\/(image|video|raw)\/upload\/(.*)$/i;
const TRANSFORM_SEGMENT_RE = /^(?:[a-z]{1,4}_[^,/]+)(?:,[a-z]{1,4}_[^,/]+)*$/i;

/**
 * Checks whether a URL is hosted on Cloudinary delivery CDN.
 */
export function isCloudinaryUrl(url) {
  return typeof url === "string" && CLOUDINARY_HOST_RE.test(url.trim());
}

/**
 * Strips any pre-existing inline transformation segments from a Cloudinary upload path
 * so duplicate transformations are never stacked.
 */
function stripExistingTransformations(restPath) {
  const parts = restPath.split("/").filter(Boolean);
  while (parts.length > 1) {
    const head = parts[0];
    if (/^v\d+$/.test(head)) {
      break;
    }
    if (TRANSFORM_SEGMENT_RE.test(head)) {
      parts.shift();
    } else {
      break;
    }
  }
  return parts.join("/");
}

/**
 * Builds an optimized Cloudinary image URL with f_auto, q_auto, c_limit,
 * dpr_auto (when enabled), and responsive width.
 * Safely passes through non-Cloudinary or local public URLs unchanged.
 */
export function buildOptimizedImageUrl(url, options = {}) {
  if (!url || typeof url !== "string") return "";

  const trimmed = url.trim();
  const match = trimmed.match(CLOUDINARY_HOST_RE);
  if (!match) return trimmed;

  const [, cloudName, resourceType, restPath] = match;
  if (resourceType !== "image") return trimmed;

  const variantPreset =
    options.variant && DELIVERY_VARIANTS[options.variant]
      ? DELIVERY_VARIANTS[options.variant]
      : {};

  const width = options.width ?? variantPreset.width ?? 800;
  const quality = options.quality ?? variantPreset.quality ?? "auto";
  const format = options.format ?? "auto";
  const crop = options.crop ?? variantPreset.crop ?? "limit";
  const dpr = options.dpr !== undefined ? options.dpr : (variantPreset.dpr ?? "auto");
  const effect = options.effect ?? variantPreset.effect;

  const transforms = [`f_${format}`, `q_${quality}`];
  if (dpr) transforms.push(`dpr_${dpr}`);
  if (width) transforms.push(`w_${Math.round(width)}`);
  if (crop) transforms.push(`c_${crop}`);
  if (effect) transforms.push(`e_${effect}`);

  const cleanAssetPath = stripExistingTransformations(restPath);
  const targetCloud = cloudName || CLOUDINARY_CONFIG.cloudName;

  return `https://res.cloudinary.com/${targetCloud}/image/upload/${transforms.join(",")}/${cleanAssetPath}`;
}

/**
 * Builds a tiny blurred placeholder URL for smooth blur-up image loading.
 */
export function buildBlurPlaceholderUrl(url) {
  if (!isCloudinaryUrl(url)) return "";
  return buildOptimizedImageUrl(url, { variant: "blur" });
}

/**
 * Generates a responsive srcset attribute string for Cloudinary images.
 */
export function buildImageSrcSet(url, widths = DEFAULT_RESPONSIVE_WIDTHS, options = {}) {
  if (!isCloudinaryUrl(url)) return undefined;

  const uniqueWidths = [...new Set(widths.map((w) => Math.round(w)).filter((w) => w > 0))].sort(
    (a, b) => a - b
  );

  return uniqueWidths
    .map((w) => `${buildOptimizedImageUrl(url, { ...options, width: w })} ${w}w`)
    .join(", ");
}

/**
 * Builds an optimized Cloudinary video URL targeting H.264 MP4/auto at 720p max.
 */
export function buildOptimizedVideoUrl(url, options = {}) {
  if (!url || typeof url !== "string") return "";

  const trimmed = url.trim();
  const match = trimmed.match(CLOUDINARY_HOST_RE);
  if (!match) return trimmed;

  const [, cloudName, resourceType, restPath] = match;
  if (resourceType !== "video") return trimmed;

  const width = options.width ?? VIDEO_CONFIG.targetMaxWidth;
  const quality = options.quality ?? "auto";
  const format = options.format ?? "auto";
  const codec = options.codec ?? VIDEO_CONFIG.targetCodec;
  const crop = options.crop ?? "limit";

  const transforms = [`f_${format}`, `q_${quality}`];
  if (codec) transforms.push(`vc_${codec}`);
  if (width) transforms.push(`w_${Math.round(width)}`);
  if (crop) transforms.push(`c_${crop}`);

  const cleanAssetPath = stripExistingTransformations(restPath);
  const targetCloud = cloudName || CLOUDINARY_CONFIG.cloudName;

  return `https://res.cloudinary.com/${targetCloud}/video/upload/${transforms.join(",")}/${cleanAssetPath}`;
}

/**
 * Derives an optimized poster image URL from a Cloudinary video URL.
 */
export function buildVideoPosterUrl(videoUrl, options = {}) {
  if (!videoUrl || typeof videoUrl !== "string") return "";

  const trimmed = videoUrl.trim();
  const match = trimmed.match(CLOUDINARY_HOST_RE);
  if (!match) return "";

  const [, cloudName, resourceType, restPath] = match;
  if (resourceType !== "video") return "";

  const width = options.width ?? VIDEO_CONFIG.thumbnailWidth ?? 640;
  const offset = options.offset ?? 0;
  const cleanAssetPath = stripExistingTransformations(restPath).replace(
    /\.(mp4|mov|webm|m4v|avi|mkv)$/i,
    ".jpg"
  );
  const jpgAssetPath = cleanAssetPath.endsWith(".jpg") ? cleanAssetPath : `${cleanAssetPath}.jpg`;
  const targetCloud = cloudName || CLOUDINARY_CONFIG.cloudName;

  return `https://res.cloudinary.com/${targetCloud}/video/upload/so_${offset},f_auto,q_auto,w_${Math.round(width)},c_limit/${jpgAssetPath}`;
}
