"use client";

import { useRef, useEffect } from "react";

interface FadingVideoProps {
  src: string;
  className?: string;
}

export function FadingVideo({ src, className = "" }: FadingVideoProps) {
  const videoARef = useRef<HTMLVideoElement>(null);
  const videoBRef = useRef<HTMLVideoElement>(null);
  const rafRef = useRef<number>(0);
  const activeRef = useRef<"a" | "b">("a");
  const crossfadingRef = useRef(false);

  useEffect(() => {
    const videoA = videoARef.current;
    const videoB = videoBRef.current;
    if (!videoA || !videoB) return;

    const CROSSFADE_DURATION = 1.5;

    function tick() {
      const active = activeRef.current === "a" ? videoA! : videoB!;
      const next = activeRef.current === "a" ? videoB! : videoA!;

      if (!active.paused && active.duration > 0) {
        const timeLeft = active.duration - active.currentTime;

        if (timeLeft < CROSSFADE_DURATION && !crossfadingRef.current) {
          crossfadingRef.current = true;
          next.currentTime = 0;
          next.play().catch(() => {});
        }

        if (crossfadingRef.current && active.duration > 0) {
          const progress = Math.min(
            1,
            1 - timeLeft / CROSSFADE_DURATION
          );
          active.style.opacity = String(1 - progress);
          next.style.opacity = String(progress);

          if (progress >= 1) {
            active.pause();
            active.currentTime = 0;
            active.style.opacity = "0";
            next.style.opacity = "1";
            activeRef.current = activeRef.current === "a" ? "b" : "a";
            crossfadingRef.current = false;
          }
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    videoA.style.opacity = "1";
    videoB.style.opacity = "0";

    videoA.play().catch(() => {});
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      videoA.pause();
      videoB.pause();
    };
  }, [src]);

  const sharedClass = `absolute inset-0 w-full h-full object-cover ${className}`;

  return (
    <div className="relative w-full h-full">
      <video
        ref={videoARef}
        src={src}
        muted
        playsInline
        preload="auto"
        className={sharedClass}
      />
      <video
        ref={videoBRef}
        src={src}
        muted
        playsInline
        preload="auto"
        className={sharedClass}
        style={{ opacity: 0 }}
      />
    </div>
  );
}
