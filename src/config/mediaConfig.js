/**
 * Centralized Media Optimization & Cloudinary Delivery Configuration.
 * Never store Cloudinary API Secrets in frontend source files.
 */

export const CLOUDINARY_CONFIG = {
  cloudName: import.meta.env?.VITE_CLOUDINARY_CLOUD_NAME || "",
  uploadPreset: import.meta.env?.VITE_CLOUDINARY_UPLOAD_PRESET || "",
  signedEndpoint: import.meta.env?.VITE_CLOUDINARY_SIGN_ENDPOINT ?? "/api/cloudinary-sign",
  strictSigned: import.meta.env?.VITE_CLOUDINARY_STRICT_SIGNED === "true",
  get imageUploadUrl() {
    if (!this.cloudName) {
      throw new Error("Missing VITE_CLOUDINARY_CLOUD_NAME environment variable.");
    }
    return `https://api.cloudinary.com/v1_1/${this.cloudName}/image/upload`;
  },
  get videoUploadUrl() {
    if (!this.cloudName) {
      throw new Error("Missing VITE_CLOUDINARY_CLOUD_NAME environment variable.");
    }
    return `https://api.cloudinary.com/v1_1/${this.cloudName}/video/upload`;
  },
};

export const IMAGE_CONTEXT_PRESETS = {
  product: {
    label: "Product Image",
    maxDimension: 2000,
    quality: 0.8,
    targetFormat: "image/webp",
    maxFileSizeMB: 15,
    maxOptimizedSizeMB: 1.5,
    minWidth: 200,
    minHeight: 200,
    generateThumbnail: false,
    thumbnailWidth: 220,
    folder: "chunav/products",
  },
  productGallery: {
    label: "Product Gallery Image",
    maxDimension: 2000,
    quality: 0.8,
    targetFormat: "image/webp",
    maxFileSizeMB: 15,
    maxOptimizedSizeMB: 1.5,
    minWidth: 200,
    minHeight: 200,
    generateThumbnail: false,
    thumbnailWidth: 220,
    folder: "chunav/products/gallery",
  },
  category: {
    label: "Category Image",
    maxDimension: 800,
    quality: 0.8,
    targetFormat: "image/webp",
    maxFileSizeMB: 10,
    maxOptimizedSizeMB: 0.6,
    minWidth: 100,
    minHeight: 100,
    generateThumbnail: false,
    thumbnailWidth: 200,
    folder: "chunav/categories",
  },
  banner: {
    label: "Hero / Banner Image",
    maxDimension: 1920,
    quality: 0.82,
    targetFormat: "image/webp",
    maxFileSizeMB: 15,
    maxOptimizedSizeMB: 1.8,
    minWidth: 400,
    minHeight: 180,
    generateThumbnail: false,
    thumbnailWidth: 250,
    folder: "chunav/banners",
  },
  promotional: {
    label: "Promotional Media",
    maxDimension: 1600,
    quality: 0.8,
    targetFormat: "image/webp",
    maxFileSizeMB: 15,
    maxOptimizedSizeMB: 1.2,
    minWidth: 250,
    minHeight: 180,
    generateThumbnail: false,
    thumbnailWidth: 220,
    folder: "chunav/promotional",
  },
  blog: {
    label: "Blog Cover Image",
    maxDimension: 1400,
    quality: 0.8,
    targetFormat: "image/webp",
    maxFileSizeMB: 12,
    maxOptimizedSizeMB: 1.0,
    minWidth: 300,
    minHeight: 180,
    generateThumbnail: false,
    thumbnailWidth: 240,
    folder: "chunav/blogs",
  },
  thumbnail: {
    label: "Thumbnail",
    maxDimension: 250,
    quality: 0.76,
    targetFormat: "image/webp",
    maxFileSizeMB: 5,
    maxOptimizedSizeMB: 0.15,
    minWidth: 50,
    minHeight: 50,
    generateThumbnail: false,
    thumbnailWidth: 220,
    folder: "chunav/thumbnails",
  },
};

export const ALLOWED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

export const VIDEO_CONFIG = {
  maxFileSizeMB: 100,
  browserOptimizeMaxSizeMB: 15,
  targetMaxWidth: 1280,
  targetMaxHeight: 720,
  targetBitrateKbps: 1500,
  targetCodec: "h264",
  targetFormat: "mp4",
  thumbnailWidth: 640,
  allowedMimeTypes: [
    "video/mp4",
    "video/webm",
    "video/quicktime",
    "video/x-m4v",
  ],
  folder: "chunav/videos",
};

export const DELIVERY_VARIANTS = {
  thumbnail: { width: 200, quality: "auto:eco", crop: "limit", dpr: false },
  adminPreview: { width: 200, quality: "auto:eco", crop: "limit", dpr: false },
  categoryIcon: { width: 250, quality: "auto:eco", crop: "limit", dpr: false },
  card: { width: 450, quality: "auto:eco", crop: "limit", dpr: false },
  blogCard: { width: 500, quality: "auto:eco", crop: "limit", dpr: false },
  detail: { width: 1100, quality: "auto", crop: "limit", dpr: false },
  blogDetail: { width: 1100, quality: "auto", crop: "limit", dpr: false },
  heroMobile: { width: 760, quality: "auto", crop: "limit", dpr: false },
  heroDesktop: { width: 1400, quality: "auto", crop: "limit", dpr: false },
  blur: { width: 32, quality: "auto:low", crop: "limit", effect: "blur:400", dpr: false },
};

export const DEFAULT_RESPONSIVE_WIDTHS = [250, 450, 800, 1100];
