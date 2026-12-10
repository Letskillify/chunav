import React, { useEffect, useRef, useState } from "react";
import { buildOptimizedVideoUrl, buildVideoPosterUrl } from "../utils/cloudinaryUrl";

/**
 * Bandwidth-aware video player:
 * - Serves Cloudinary 720p H.264 optimized video URL (f_auto,q_auto,vc_h264,w_1280,c_limit)
 * - Uses poster image before playback
 * - Uses preload="none" and lazy-loads source only when near viewport
 * - Automatically pauses playback when leaving the viewport
 * - Never autoplays unless explicitly requested (with muted=true enforced)
 */
const OptimizedVideo = ({
  src,
  poster,
  title = "प्रचार वीडियो",
  className = "w-full rounded-2xl bg-black aspect-video object-cover",
  autoPlay = false,
  muted = false,
  controls = true,
  loop = false,
  maxWidth = 1280,
}) => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  const optimizedSrc = buildOptimizedVideoUrl(src, { width: maxWidth });
  const resolvedPoster = poster || buildVideoPosterUrl(src);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShouldLoad(true);
          } else if (videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
          }
        });
      },
      { rootMargin: "150px 0px", threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!src) return null;

  return (
    <div ref={containerRef} className="relative w-full">
      <video
        ref={videoRef}
        src={shouldLoad ? optimizedSrc : undefined}
        poster={resolvedPoster || undefined}
        controls={controls}
        loop={loop}
        autoPlay={autoPlay}
        muted={autoPlay ? true : muted}
        playsInline
        preload="none"
        aria-label={title}
        className={className}
      />
    </div>
  );
};

export default OptimizedVideo;
