"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectSlide } from "../data/portfolio";

type ProjectImageSliderProps = {
  slides: ProjectSlide[];
  projectName: string;
  enableHoverZoom?: boolean;
};

export function ProjectImageSlider({
  slides,
  projectName,
  enableHoverZoom = false,
}: ProjectImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setActiveIndex(0);
  }, [slides]);

  const count = slides.length;
  const safeIndex = activeIndex < count ? activeIndex : 0;
  const current = slides[safeIndex];

  if (!current) return null;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || count <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) < 36) return;
    if (delta > 0) goNext();
    else goPrev();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (count <= 1) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <div
      className="overflow-hidden rounded-xl border border-rule bg-canvas"
      tabIndex={count > 1 ? 0 : undefined}
      onKeyDown={handleKeyDown}
      role={count > 1 ? "region" : undefined}
      aria-roledescription={count > 1 ? "carousel" : undefined}
      aria-label={count > 1 ? `${projectName} screenshots` : undefined}
    >
      <div
        className="relative overflow-hidden bg-canvas"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${safeIndex * 100}%)` }}
        >
          {slides.map((slide, idx) => (
            <div key={slide.src} className="w-full shrink-0">
              <img
                src={slide.src}
                alt={slide.alt}
                loading={idx === 0 ? "lazy" : "eager"}
                className={`aspect-[16/10] w-full object-cover object-top ${
                  enableHoverZoom
                    ? "transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                    : ""
                }`}
              />
            </div>
          ))}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Previous ${projectName} slide`}
              className="absolute left-3 top-1/2 z-10 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-sm transition-all duration-200 hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:opacity-80 sm:group-hover:opacity-100"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label={`Next ${projectName} slide`}
              className="absolute right-3 top-1/2 z-10 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-sm transition-all duration-200 hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:opacity-80 sm:group-hover:opacity-100"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="flex items-center justify-between gap-3 border-t border-rule bg-surface/90 px-3.5 py-2.5">
          <div className="min-w-0 truncate font-mono text-[11px] text-secondary">
            <span className="text-accent">
              0{safeIndex + 1} / 0{count}
            </span>
            {current.label && (
              <span className="ml-2 text-muted">· {current.label}</span>
            )}
          </div>

          <div
            className="flex shrink-0 items-center gap-1.5"
            role="tablist"
            aria-label={`${projectName} slide indicators`}
          >
            {slides.map((slide, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View slide ${idx + 1}: ${slide.label || slide.alt}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? "w-5 bg-accent"
                      : "w-1.5 bg-[var(--rule-strong)] hover:bg-muted"
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
