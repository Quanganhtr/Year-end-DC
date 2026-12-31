"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AdminScreen, Brand } from "./LetterScreen";

const navigationButton = "cursor-pointer py-3 disabled:cursor-default disabled:opacity-40";

export type Slide = {
  kind: "toOther" | "toSelf";
  to: string;
  text: string;
};

export function Slideshow({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const slide = slides[index];
  const last = index === slides.length - 1;

  const next = useCallback(() => {
    setIndex((i) => last ? 0 : i + 1);
  }, [last]);

  const prev = useCallback(() => {
    setIndex((i) => Math.max(i - 1, 0));
  }, []);

  useEffect(() => {
    if (!slide) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
      if (e.key === " " || e.key === "Enter") {
        if (e.target instanceof Element && e.target.closest("button, a")) return;
      } else if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;

      e.preventDefault();
      if (e.key === "ArrowLeft") prev();
      else next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, slide]);

  useEffect(() => {
    const sync = () => {
      setCanExpand(document.fullscreenEnabled);
      setFullscreen(Boolean(document.fullscreenElement));
    };
    sync();
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  async function toggleFullscreen() {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }

  return (
    <AdminScreen show>
      <div className="mx-auto flex h-dvh max-w-[1600px] flex-col gap-5 px-6 py-6 sm:px-12 sm:py-10 lg:px-20">
        <header className="flex items-center justify-between gap-2 pr-12 lg:pr-0">
          <div className="w-[min(40vw,240px)]"><Brand /></div>
          <div className="flex items-center gap-2 sm:gap-8">
            <Link href="/admin" prefetch={false} className="text-sm hover:underline" onClick={() => {
              if (document.fullscreenElement) void document.exitFullscreen();
            }}>← Admin</Link>
            {canExpand && (
              <button
                className="cursor-pointer p-2 hover:opacity-75"
                aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                onClick={() => toggleFullscreen().catch(() => setCanExpand(false))}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d={fullscreen ? "M9 3v6H3m18 0h-6V3M3 15h6v6m6 0v-6h6" : "M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"} />
                </svg>
              </button>
            )}
          </div>
        </header>
        {slide ? (
          <>
            <article
              key={index}
              aria-live="polite"
              onClick={next}
              className="mx-auto flex min-h-0 w-full max-w-[1120px] flex-1 cursor-pointer flex-col justify-center gap-5 text-center wrap-anywhere sm:gap-8 motion-safe:animate-[letter-in_.5s_ease-out_both]"
            >
              <h1 className="text-xl font-semibold sm:text-3xl">
                {slide.kind === "toSelf" ? `${slide.to} · To myself` : `To ${slide.to}`}
              </h1>
              <blockquote
                tabIndex={0}
                className="overflow-y-auto px-2 text-[clamp(1.375rem,3.2vw,3.5rem)] leading-[1.4] whitespace-pre-wrap"
              >
                {slide.text}
              </blockquote>
            </article>
            <footer className="flex items-center justify-between gap-3 border-t border-dashed border-white/60 pt-5">
              <span className="tabular-nums">{index + 1} / {slides.length}</span>
              <div className="flex items-center gap-3 sm:gap-6">
                <button disabled={index === 0} onClick={prev} className={navigationButton}>Back</button>
                <button onClick={next} className={navigationButton}>
                  {last ? "Start over" : "Next letter"}
                </button>
              </div>
            </footer>
          </>
        ) : (
          <p className="m-auto text-3xl">No letters yet.</p>
        )}
      </div>
    </AdminScreen>
  );
}
