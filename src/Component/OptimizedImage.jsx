import React, { useState } from "react";
import { DELIVERY_VARIANTS } from "../config/mediaConfig";
import {
  buildBlurPlaceholderUrl,
  buildImageSrcSet,
  buildOptimizedImageUrl,
  isCloudinaryUrl,
} from "../utils/cloudinaryUrl";

const DEFAULT_SIZES_BY_VARIANT = {
  thumbnail: "(max-width: 640px) 150px, 200px",
  adminPreview: "160px",
  categoryIcon: "(max-width: 640px) 80px, 120px",
  card: "(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 320px",
  blogCard: "(max-width: 768px) 95vw, (max-width: 1024px) 46vw, 400px",
  detail: "(max-width: 640px) 95vw, 500px",
  blogDetail: "(max-width: 768px) 95vw, 800px",
  heroMobile: "100vw",
  heroDesktop: "100vw",
};

const DEFAULT_WIDTHS_BY_VARIANT = {
  thumbnail: [150, 220],
  adminPreview: [160, 250],
  categoryIcon: [160, 250],
  card: [320, 450],
  blogCard: [360, 500],
  detail: [600, 1000, 1150],
  blogDetail: [600, 1000, 1150],
  heroMobile: [480, 760],
  heroDesktop: [1000, 1600],
};

/**
 * Responsive image component:
 * - Transforms Cloudinary URLs with f_auto, q_auto, dpr_auto, c_limit and variant width
 * - Generates srcset & sizes for responsive delivery
 * - Enforces lazy loading below the fold; fetchPriority="high" only when priority="high"
 * - Applies lightweight blur-up placeholder for Cloudinary assets
 */
const OptimizedImage = ({
  src,
  alt,
  variant = "card",
  width,
  height,
  sizes,
  widths,
  priority = "auto",
  blurPlaceholder = true,
  fallbackSrc = "/images/optimized/bestseller_bjp_flag.webp",
  className = "",
  style = {},
  onError,
  onLoad,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const activeSrc = failed && fallbackSrc ? fallbackSrc : src || fallbackSrc;
  const isCdn = isCloudinaryUrl(activeSrc);
  const variantCfg = DELIVERY_VARIANTS[variant] || DELIVERY_VARIANTS.card;
  const resolvedWidth = width || variantCfg.width || 450;
  const resolvedHeight = height || Math.round(resolvedWidth * 0.75);

  const optimizedSrc = isCdn
    ? buildOptimizedImageUrl(activeSrc, { variant, width: resolvedWidth })
    : activeSrc;

  const srcSet = isCdn
    ? buildImageSrcSet(
        activeSrc,
        widths || DEFAULT_WIDTHS_BY_VARIANT[variant] || [resolvedWidth],
        { variant }
      )
    : undefined;

  const resolvedSizes = srcSet
    ? sizes || DEFAULT_SIZES_BY_VARIANT[variant] || "100vw"
    : undefined;

  const blurUrl = isCdn && blurPlaceholder && !loaded ? buildBlurPlaceholderUrl(activeSrc) : "";
  const isHighPriority = priority === "high";

  const mergedStyle = {
    ...style,
    ...(blurUrl
      ? {
          backgroundImage: `url("${blurUrl}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }
      : {}),
  };

  return (
    <img
      src={optimizedSrc}
      srcSet={srcSet}
      sizes={resolvedSizes}
      alt={alt || ""}
      width={resolvedWidth}
      height={resolvedHeight}
      loading={isHighPriority ? "eager" : "lazy"}
      fetchPriority={isHighPriority ? "high" : undefined}
      decoding="async"
      className={className}
      style={mergedStyle}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        if (!failed && fallbackSrc && activeSrc !== fallbackSrc) {
          setFailed(true);
        }
        onError?.(e);
      }}
      {...rest}
    />
  );
};

export default OptimizedImage;
