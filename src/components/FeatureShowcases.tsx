"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Pause, Play } from "lucide-react";

const showcases = [
  {
    id: "dictation",
    title: "Dictation",
    headline: "Speak your next sentence.",
    description: "Hold Right Ctrl and talk. Q cleans up the transcript and puts it right into the text field you already have open.",
    videoLabel: "Q turns spoken words into a clean sentence in a comment field.",
  },
  {
    id: "circle-to-search",
    title: "Circle to Search",
    headline: "Draw a circle. Get an answer.",
    description: "Lasso a paragraph or image on your screen and ask Q about it. You can also save the selected area as a screenshot.",
    videoLabel: "A coral lasso closes around a paragraph and Q answers a question about it.",
  },
] as const;

function FeatureShowcase({ showcase }: { showcase: typeof showcases[number] }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hoverPlaying = useRef(false);
  const [playing, setPlaying] = useState(false);
  const { id, title, headline, description, videoLabel } = showcase;
  const source = `/media/${id}`;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        hoverPlaying.current = false;
        video.pause();
      }
    });

    function onMotionPreferenceChange() {
      if (reducedMotion.matches && hoverPlaying.current) {
        hoverPlaying.current = false;
        video?.pause();
      }
    }

    visibility.observe(video);
    reducedMotion.addEventListener("change", onMotionPreferenceChange);
    return () => {
      visibility.disconnect();
      reducedMotion.removeEventListener("change", onMotionPreferenceChange);
    };
  }, []);

  function startOnHover(event: PointerEvent<HTMLDivElement>) {
    const video = videoRef.current;
    if (event.pointerType !== "mouse" || !video?.paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    hoverPlaying.current = true;
    void video.play().catch(() => {});
  }

  function stopOnLeave() {
    if (!hoverPlaying.current) return;
    hoverPlaying.current = false;
    videoRef.current?.pause();
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    hoverPlaying.current = false;
    if (video.paused) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  const action = playing ? "Pause" : "Play";
  const Icon = playing ? Pause : Play;

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="feature-showcase">
      <div className="feature-showcase__copy">
        <p className="feature-showcase__name">{title}</p>
        <h2 id={`${id}-heading`}>{headline}</h2>
        <p className="feature-showcase__description">{description}</p>
        <button
          type="button"
          className="feature-showcase__playback"
          aria-label={`${action} ${title} demo`}
          aria-controls={`${id}-demo`}
          onClick={togglePlayback}
        >
          <span><Icon size={15} aria-hidden="true" /></span>
          <span className="feature-showcase__action">{action} demo</span>
          <span className="feature-showcase__hover-hint" aria-hidden="true">
            Hover to see demo
          </span>
        </button>
      </div>
      <div
        className="feature-showcase__frame"
        onPointerEnter={startOnHover}
        onPointerLeave={stopOnLeave}
      >
        <video
          ref={videoRef}
          id={`${id}-demo`}
          aria-label={videoLabel}
          src={`${source}.mp4`}
          poster={`${source}.webp`}
          width={960}
          height={540}
          preload="none"
          muted
          playsInline
          loop
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </div>
    </section>
  );
}

export function FeatureShowcases() {
  return (
    <div className="feature-showcases">
      {showcases.map((showcase) => <FeatureShowcase key={showcase.id} showcase={showcase} />)}
    </div>
  );
}
