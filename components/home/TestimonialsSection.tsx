"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Star, CheckCircle2, ArrowLeft, ArrowRight, Pause, Play } from "@/components/ui/icons";
import { REVIEWS } from "@/data/mock-data";

export function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const isInteractingRef = useRef(false);
  const pauseTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Triple reviews array to guarantee a seamless, infinite loop
  const displayReviews = [...REVIEWS, ...REVIEWS, ...REVIEWS];

  // Continuous auto-movement animation using requestAnimationFrame
  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let animationFrameId: number;
    let lastTime = performance.now();
    // 38 pixels per second: steady, readable, luxury glide
    const speed = 38;

    const loop = (currentTime: number) => {
      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      // Check if user prefers reduced motion on the fly
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!isPaused && isPlaying && !isInteractingRef.current && !prefersReducedMotion && container) {
        const oneThirdWidth = container.scrollWidth / 3;

        container.scrollLeft += speed * delta;

        // When we've scrolled past the second third, seamlessly wrap back to the first third
        if (container.scrollLeft >= oneThirdWidth * 2) {
          container.scrollLeft -= oneThirdWidth;
        } else if (container.scrollLeft <= 0) {
          container.scrollLeft += oneThirdWidth;
        }
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (pauseTimeoutRef.current) {
        clearTimeout(pauseTimeoutRef.current);
      }
    };
  }, [isPaused, isPlaying]);

  // Temporarily pause auto-movement during manual arrow interactions
  const pauseTemporarily = useCallback((durationMs = 3500) => {
    isInteractingRef.current = true;
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
    }
    pauseTimeoutRef.current = setTimeout(() => {
      isInteractingRef.current = false;
    }, durationMs);
  }, []);

  const handleNext = () => {
    if (!scrollRef.current) return;
    pauseTemporarily(3500);
    const container = scrollRef.current;
    const cardWidth = container.clientWidth > 768 ? 420 : 320;
    container.scrollBy({ left: cardWidth, behavior: "smooth" });
  };

  const handlePrev = () => {
    if (!scrollRef.current) return;
    pauseTemporarily(3500);
    const container = scrollRef.current;
    const cardWidth = container.clientWidth > 768 ? 420 : 320;
    if (container.scrollLeft <= cardWidth) {
      container.scrollLeft += container.scrollWidth / 3;
    }
    container.scrollBy({ left: -cardWidth, behavior: "smooth" });
  };

  const togglePlayPause = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <section className="py-12 md:py-20 overflow-hidden bg-white select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 md:mb-12">
          <div>
            <h2 className="font-integral text-3xl sm:text-4xl md:text-5xl font-black text-black tracking-tight">
              OUR HAPPY CUSTOMERS
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <span
                className={`inline-block w-2 h-2 rounded-full ${
                  isPlaying && !isPaused ? "bg-emerald-500 animate-pulse" : "bg-neutral-400"
                }`}
              />
              <span className="text-xs font-medium text-neutral-500 uppercase tracking-wider">
                {isPlaying && !isPaused ? "Live customer stories • Auto-moving" : "Paused"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            {/* Play / Pause Toggle */}
            <button
              onClick={togglePlayPause}
              className="p-2.5 rounded-full border border-black/10 hover:border-black text-black hover:bg-black/5 transition-all flex items-center justify-center"
              aria-label={isPlaying ? "Pause auto-scroll" : "Play auto-scroll"}
              title={isPlaying ? "Pause movement" : "Resume movement"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            </button>

            {/* Prev & Next Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full border border-black/10 hover:border-black text-black hover:bg-black hover:text-white transition-all active:scale-95"
              aria-label="Previous review"
              title="Previous review"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-2.5 rounded-full border border-black/10 hover:border-black text-black hover:bg-black hover:text-white transition-all active:scale-95"
              aria-label="Next review"
              title="Next review"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Moving Reviews Carousel with Edge Mask */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
        }}
      >
        <div
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="flex gap-5 overflow-x-auto no-scrollbar py-4 px-4 md:px-8 cursor-grab active:cursor-grabbing"
        >
          {displayReviews.map((review, idx) => (
            <article
              key={`${review.id}-${idx}`}
              className="w-[300px] sm:w-[360px] md:w-[400px] shrink-0 border border-black/10 rounded-[20px] p-6 sm:p-8 bg-white flex flex-col justify-between space-y-4 hover:border-black/30 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-[#FFC633] mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 sm:w-5 sm:h-5 ${
                        i < review.rating ? "fill-current" : "text-neutral-200"
                      }`}
                    />
                  ))}
                </div>

                {/* Author & Verified Badge */}
                <div className="flex items-center gap-1.5 mb-2.5">
                  <span className="font-bold text-base sm:text-lg md:text-xl text-black">
                    {review.author}
                  </span>
                  {review.verified && (
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#01AB31] fill-white" />
                  )}
                </div>

                {/* Comment */}
                <p className="text-black/60 text-sm sm:text-base leading-relaxed line-clamp-4 group-hover:line-clamp-none transition-all">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              {/* Verified Purchase footer */}
              <div className="pt-2 border-t border-black/5 flex items-center justify-between text-xs text-neutral-400">
                <span>Verified Buyer</span>
                <span>Shop.co</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
