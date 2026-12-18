"use client";

import { useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

const videos = [
  {
    id: "brand-film",
    label: "Brand Film",
    src: "/intro%20video/YEQARI_GLOBAL_brand_film_production_20261009145209.mp4",
  },
];

export function IntroVideoShowcase() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const activeVideo = videos[activeIndex];

  function togglePlay() {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  }

  function toggleMute() {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  }

  function switchVideo(index: number) {
    setActiveIndex(index);
    setIsPlaying(true);
  }

  return (
    <section className="bg-[#15131C] py-16 lg:py-24 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#BCA4FF]">
              YEQARI GLOBAL &mdash; SHOWREEL
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Built beyond the brief.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {videos.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                onClick={() => switchVideo(idx)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  activeIndex === idx
                    ? "bg-[#7046E8] text-white"
                    : "bg-white/10 text-white/70 hover:bg-white/15 hover:text-white"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-8 overflow-hidden rounded-3xl border border-white/15 bg-black shadow-[0_24px_64px_-16px_rgba(112,70,232,0.35)]">
          <video
            key={activeVideo.src}
            ref={videoRef}
            src={activeVideo.src}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="metadata"
            className="aspect-video w-full object-cover"
          />

          <div className="absolute bottom-4 right-4 flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#15131C]/80 text-white backdrop-blur-md border border-white/15 hover:bg-[#7046E8] transition-colors"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#15131C]/80 text-white backdrop-blur-md border border-white/15 hover:bg-[#7046E8] transition-colors"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
