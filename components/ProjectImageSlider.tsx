"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectSlide } from "../data/portfolio";

type ProjectImageSliderProps = {
  slides: ProjectSlide[];
  projectName: string;
  enableHoverZoom?: boolean;
  autoPlayMs?: number;
};

export function ProjectImageSlider({
  slides,
  projectName,
  enableHoverZoom = false,
  autoPlayMs = 4000,
}: ProjectImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;
  const safeIndex = activeIndex < count ? activeIndex : 0;
  const current = slides[safeIndex];

  useEffect(() => {
    setActiveIndex(0);
  }, [slides]);

  useEffect(() => {
    if (count <= 1 || isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, autoPlayMs);

    return () => window.clearInterval(timer);
  }, [count, isPaused, autoPlayMs]);

  if (!current) return null;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % count);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    setIsPaused(false);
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
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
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
          className="flex transition-transform duration-700 ease-out"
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
