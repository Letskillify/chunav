import { createContext, useContext } from "react";

export const SITE_MEDIA_CACHE_KEY = "chunav_site_media_homepage_v1";
export const SITE_MEDIA_CACHE_TTL_MS = 5 * 60 * 1000;

export const DEFAULT_SITE_MEDIA = {
  heroDesktopUrl: "",
  heroMobileUrl: "",
  promotionalImageUrl: "",
  promotionalVideoUrl: "",
  promotionalVideoPosterUrl: "",
  categoryImages: {},
};

export const SiteMediaContext = createContext({
  siteMedia: DEFAULT_SITE_MEDIA,
  loading: false,
  refreshSiteMedia: async () => {},
});

export function invalidateSiteMediaCache() {
  try {
    sessionStorage.removeItem(SITE_MEDIA_CACHE_KEY);
  } catch {
    // Ignore storage errors in private mode
  }
}

export function readCachedSiteMedia() {
  try {
    const raw = sessionStorage.getItem(SITE_MEDIA_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.savedAt > SITE_MEDIA_CACHE_TTL_MS) {
      sessionStorage.removeItem(SITE_MEDIA_CACHE_KEY);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

export function writeCachedSiteMedia(data) {
  try {
    sessionStorage.setItem(
      SITE_MEDIA_CACHE_KEY,
      JSON.stringify({ savedAt: Date.now(), data })
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function useSiteMedia() {
  return useContext(SiteMediaContext);
}
