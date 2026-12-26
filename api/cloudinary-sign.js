/* global process, Buffer */
import crypto from "node:crypto";
import { v2 as cloudinary } from "cloudinary";

const FIREBASE_PROJECT_ID = process.env.FIREBASE_PROJECT_ID;
const GOOGLE_CERTS_URL =
  "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";

const ALLOWED_FOLDERS = {
  product: "chunav/products",
  productGallery: "chunav/products/gallery",
  category: "chunav/categories",
  banner: "chunav/banners",
  promotional: "chunav/promotional",
  blog: "chunav/blogs",
  video: "chunav/videos",
};

const ALLOWED_IMAGE_MIMES = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"]);
const ALLOWED_VIDEO_MIMES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "video/x-m4v",
]);

const MAX_IMAGE_BYTES = 15 * 1024 * 1024;
const MAX_VIDEO_BYTES = 100 * 1024 * 1024;

let cachedCerts = { certs: null, expiresAt: 0 };

async function getGooglePublicCerts() {
  if (cachedCerts.certs && Date.now() < cachedCerts.expiresAt) {
    return cachedCerts.certs;
  }

  const res = await fetch(GOOGLE_CERTS_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch Firebase public certificates (${res.status})`);
  }

  const cacheControl = res.headers.get("cache-control") || "";
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const ttlMs = maxAgeMatch ? Number(maxAgeMatch[1]) * 1000 : 3600 * 1000;
  const certs = await res.json();

  cachedCerts = { certs, expiresAt: Date.now() + ttlMs };
  return certs;
}

function decodeBase64UrlJson(segment) {
  const normalized = segment.replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(Buffer.from(normalized, "base64").toString("utf8"));
}

async function verifyFirebaseAdminToken(idToken) {
  const parts = String(idToken || "").split(".");
  if (parts.length !== 3) {
    throw new Error("Invalid token format");
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  const header = decodeBase64UrlJson(headerB64);
  const payload = decodeBase64UrlJson(payloadB64);

  if (header.alg !== "RS256" || !header.kid) {
    throw new Error("Unsupported JWT algorithm or missing kid");
  }

  const certs = await getGooglePublicCerts();
  const certPem = certs[header.kid];
  if (!certPem) {
    throw new Error("Unknown token key id");
  }

  const verifier = crypto.createVerify("RSA-SHA256");
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();

  const sigBuffer = Buffer.from(signatureB64.replace(/-/g, "+").replace(/_/g, "/"), "base64");
  if (!verifier.verify(certPem, sigBuffer)) {
    throw new Error("Invalid token signature");
  }

  const now = Math.floor(Date.now() / 1000);
  if (payload.exp <= now) throw new Error("Token expired");
  if (payload.iat > now + 300) throw new Error("Token issued in the future");
  if (payload.aud !== FIREBASE_PROJECT_ID) throw new Error("Invalid token audience");
  if (payload.iss !== `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`) {
    throw new Error("Invalid token issuer");
  }
  if (!payload.sub) throw new Error("Missing token subject");

  return payload;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!FIREBASE_PROJECT_ID || !cloudName || !apiKey || !apiSecret) {
    return res.status(503).json({
      error: "Server Cloudinary signing or Firebase verification environment variables are not configured.",
    });
  }

  const authHeader = req.headers.authorization || "";
  const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!idToken) {
    return res.status(401).json({ error: "Missing Authorization Bearer token" });
  }

  let claims;
  try {
    claims = await verifyFirebaseAdminToken(idToken);
  } catch (err) {
    return res.status(401).json({ error: `Unauthorized: ${err.message}` });
  }

  if (claims.admin !== true) {
    return res.status(403).json({ error: "Forbidden: admin custom claim required" });
  }

  const {
    resourceType = "image",
    context = "product",
    mimeType = "",
    fileSize = 0,
  } = req.body || {};

  if (resourceType !== "image" && resourceType !== "video") {
    return res.status(400).json({ error: "Invalid resourceType" });
  }

  if (resourceType === "image" && !ALLOWED_FOLDERS[context]) {
    return res.status(400).json({ error: "Invalid upload context" });
  }

  const parsedSize = Number(fileSize);
  if (!Number.isFinite(parsedSize) || parsedSize <= 0) {
    return res.status(400).json({ error: "Valid positive fileSize is required" });
  }

  if (resourceType === "image") {
    if (!ALLOWED_IMAGE_MIMES.has(mimeType)) {
      return res.status(400).json({ error: "Valid image mimeType (jpg/png/webp) is required" });
    }
    if (parsedSize > MAX_IMAGE_BYTES) {
      return res.status(400).json({ error: "Image exceeds 15MB limit" });
    }
  } else {
    if (!ALLOWED_VIDEO_MIMES.has(mimeType)) {
      return res.status(400).json({ error: "Valid video mimeType (mp4/webm/mov) is required" });
    }
    if (parsedSize > MAX_VIDEO_BYTES) {
      return res.status(400).json({ error: "Video exceeds 100MB limit" });
    }
  }

  const folder =
    resourceType === "video"
      ? ALLOWED_FOLDERS.video
      : ALLOWED_FOLDERS[context];

  const timestamp = Math.floor(Date.now() / 1000);
  const paramsToSign = {
    folder,
    timestamp,
    ...(resourceType === "image"
      ? { allowed_formats: "jpg,jpeg,png,webp" }
      : {
          allowed_formats: "mp4,webm,mov,m4v",
          eager: "f_mp4,vc_h264,w_1280,h_720,c_limit,q_auto",
          eager_async: "true",
        }),
  };

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  const signature = cloudinary.utils.api_sign_request(paramsToSign, apiSecret);

  return res.status(200).json({
    cloudName,
    apiKey,
    timestamp,
    signature,
    folder,
    resourceType,
    allowedFormats: paramsToSign.allowed_formats,
    ...(paramsToSign.eager ? { eager: paramsToSign.eager, eagerAsync: "true" } : {}),
  });
}
