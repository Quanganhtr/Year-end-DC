"use client";

import { useEffect, useRef, useState } from "react";

const track = "/music/Jackson Wang - Thank You (Official Music Video).mp3";
const volume = 0.25;

export function BackgroundMusic() {
  const audio = useRef<HTMLAudioElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  function play() {
    const player = audio.current;
    if (!player) return;
    player.volume = 0;
    // A browser can reject playback until the user explicitly presses Play.
    void player.play().catch(() => setPlaying(false));
  }

  useEffect(() => {
    const controller = new AbortController();
    function firstInteraction(event: MouseEvent | KeyboardEvent) {
      if (event instanceof KeyboardEvent) {
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        if (event.key.length !== 1 && event.key !== "Enter") return;
      }
      controller.abort();
      if (event.target instanceof Node && toggle.current?.contains(event.target)) return;
      play();
    }

    const options = { capture: true, signal: controller.signal };
    window.addEventListener("click", firstInteraction, options);
    window.addEventListener("keydown", firstInteraction, options);
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const player = audio.current;
    if (!player || !playing) return;
    const start = performance.now();
    let frame: number;
    function fade(now: number) {
      if (!player || player.paused) return;
      const progress = Math.min(1, Math.max(0, (now - start) / 1200));
      player.volume = volume * progress;
      if (progress < 1) frame = requestAnimationFrame(fade);
    }
    frame = requestAnimationFrame(fade);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const label = unavailable ? "Music unavailable" : playing ? "Pause music" : "Play music";
  return (
    <>
      <audio
        ref={audio}
        src={track}
        loop
        preload="metadata"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setUnavailable(true)}
      />
      <button
        ref={toggle}
        type="button"
        disabled={unavailable}
        aria-label={label}
        title={label}
        onClick={() => audio.current?.paused ? play() : audio.current?.pause()}
        className="fixed top-4 right-4 z-50 grid size-11 cursor-pointer place-items-center rounded-full border border-white/60 bg-black/15 text-white backdrop-blur-sm transition hover:bg-black/30 focus-visible:outline-2 focus-visible:outline-offset-4 disabled:opacity-50 sm:top-6 sm:right-6"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 9h4l5-4v14l-5-4H3z" />
          {playing ? <path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" /> : <path d="m16 10 5 5m0-5-5 5" />}
        </svg>
      </button>
    </>
  );
}
