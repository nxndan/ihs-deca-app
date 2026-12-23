"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Full-bleed background for the home hero.
 *
 * Plays /public/hero.mp4 muted on a seamless loop, starting from a random
 * point on every visit. The stage-light backdrop shows until the video is
 * ready, then the footage fades in so the random jump is never visible.
 */
const VIDEO_SRC = "/hero.mp4";

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      setReady(true);
      video.play().catch(() => {});
    };

    const startAtRandom = () => {
      const d = video.duration;
      if (!Number.isFinite(d) || d <= 0) return reveal();
      video.addEventListener("seeked", reveal, { once: true });
      video.currentTime = Math.random() * d;
    };

    // Metadata may already be in by the time this runs (cached file).
    if (video.readyState >= 1) startAtRandom();
    else video.addEventListener("loadedmetadata", startAtRandom, { once: true });

    return () => {
      video.removeEventListener("loadedmetadata", startAtRandom);
      video.removeEventListener("seeked", reveal);
    };
  }, []);

  return (
    <div aria-hidden="true" className="hero-stage">
      {/* Backdrop shown until the footage is ready. */}
      <div className="hero-stage__light" />
      <video
        ref={ref}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
        src={VIDEO_SRC}
        muted
        loop
        playsInline
        preload="auto"
        tabIndex={-1}
      />
      {/* Dims the footage so the white title stays the focus. */}
      <div className="absolute inset-0 bg-[#0c0a12]/45" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(12,10,18,0.15),rgba(12,10,18,0.55))]" />
    </div>
  );
}
