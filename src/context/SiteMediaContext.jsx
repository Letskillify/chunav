import React, { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../Firebase";
import {
  DEFAULT_SITE_MEDIA,
  SiteMediaContext,
  readCachedSiteMedia,
  writeCachedSiteMedia,
} from "./siteMediaStore";

/**
 * Single shared provider for `site_media/homepage` so Banner, CategoriesSection,
 * and Home share one cached Firestore read instead of opening 3 separate listeners.
 */
export const SiteMediaProvider = ({ children }) => {
  const [siteMedia, setSiteMedia] = useState(
    () => readCachedSiteMedia() || DEFAULT_SITE_MEDIA
  );
  const [loading, setLoading] = useState(() => !readCachedSiteMedia());

  const fetchSiteMedia = async (force = false) => {
    if (!force) {
      const cached = readCachedSiteMedia();
      if (cached) {
        setSiteMedia({
          ...DEFAULT_SITE_MEDIA,
          ...cached,
          categoryImages: cached.categoryImages || {},
        });
        setLoading(false);
        return;
      }
    }

    try {
      const snap = await getDoc(doc(db, "site_media", "homepage"));
      if (snap.exists()) {
        const data = snap.data();
        const normalized = {
          ...DEFAULT_SITE_MEDIA,
          ...data,
          categoryImages: data.categoryImages || {},
        };
        setSiteMedia(normalized);
        writeCachedSiteMedia(normalized);
      }
    } catch {
      // Preserve defaults gracefully
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSiteMedia(false);
  }, []);

  return (
    <SiteMediaContext.Provider
      value={{
        siteMedia,
        loading,
        refreshSiteMedia: () => fetchSiteMedia(true),
      }}
    >
      {children}
    </SiteMediaContext.Provider>
  );
};
