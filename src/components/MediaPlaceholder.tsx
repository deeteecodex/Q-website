"use client";

import { useState } from "react";

interface MediaPlaceholderProps {
  src: string;
  hasVideo: boolean;
  poster: React.ReactNode;
  label: string;
  className?: string;
}

/**
 * Renders a styled dark-glass poster UI beneath an optional MP4 video slot.
 * Because `hasVideo` is resolved at build time from `public/media/`, missing
 * MP4 files never trigger 404 console errors or broken media icons.
 */
export function MediaPlaceholder({
  src,
  hasVideo,
  poster,
  label,
  className = "",
}: MediaPlaceholderProps) {
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const shouldRenderVideo = hasVideo && !videoError;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      data-video-slot={src}
      aria-label={label}
    >
      {/* Always-present dark-glass fallback poster */}
      <div
        className={`h-full w-full transition-opacity duration-500 ${
          shouldRenderVideo && videoReady ? "opacity-0" : "opacity-100"
        }`}
      >
        {poster}
      </div>

      {/* Real MP4 mounts automatically once dropped into public/media/ */}
      {shouldRenderVideo && (
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoError(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
