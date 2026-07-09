"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { galleryVisuals } from "@/lib/gallery-visuals";
import type { GalleryItem } from "@/lib/site-config";

function Slide({ item }: { item: GalleryItem }) {
  const visual = galleryVisuals[item.id];
  const Icon = visual?.icon;
  const image = visual?.image;

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br p-8 text-center ${
        visual?.gradient ?? "from-ink-800 to-ink-950"
      }`}
    >
      {image ? (
        <Image
          src={image}
          alt={`${item.title} — ${item.category}`}
          fill
          sizes="(max-width: 640px) 100vw, 80vw"
          className="object-cover"
        />
      ) : null}
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/30"
        aria-hidden="true"
      />
      <div className="relative flex flex-col items-center gap-4">
        {Icon ? <Icon className="h-14 w-14 text-white/90" aria-hidden="true" /> : null}
        <div>
          <p className="font-heading text-lg font-semibold text-white sm:text-xl">
            {item.title}
          </p>
          <p className="mt-1 text-xs uppercase tracking-widest text-white/60">
            {item.category}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function GalleryCarousel({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (i: number) => setIndex((i + items.length) % items.length),
    [items.length]
  );
  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (!playing) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [playing, items.length]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setPlaying(false)}
      onMouseLeave={() => setPlaying(true)}
      onFocus={() => setPlaying(false)}
      onBlur={() => setPlaying(true)}
    >
      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Workshop gallery"
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="aspect-[16/9] w-full overflow-hidden rounded-3xl shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-brand-gold-500 sm:aspect-[21/9]"
      >
        <div aria-live="polite" className="h-full w-full">
          <Slide item={items[index]} />
        </div>
      </div>

      <button
        type="button"
        onClick={prev}
        aria-label="Previous image"
        className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink-950/60 text-white backdrop-blur transition-colors hover:bg-ink-950/80 focus-visible:outline-2 focus-visible:outline-white sm:left-5"
      >
        <ChevronLeft className="h-6 w-6" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next image"
        className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink-950/60 text-white backdrop-blur transition-colors hover:bg-ink-950/80 focus-visible:outline-2 focus-visible:outline-white sm:right-5"
      >
        <ChevronRight className="h-6 w-6" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause slideshow" : "Play slideshow"}
        className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink-950/60 text-white backdrop-blur transition-colors hover:bg-ink-950/80 focus-visible:outline-2 focus-visible:outline-white sm:bottom-4 sm:right-4"
      >
        {playing ? (
          <Pause className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Play className="h-4 w-4" aria-hidden="true" />
        )}
      </button>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}: ${item.title}`}
            aria-current={i === index}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === index ? "w-7 bg-brand-red-600" : "w-2.5 bg-ink-200 hover:bg-ink-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
