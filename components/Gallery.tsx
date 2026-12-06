"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import { InstagramIcon } from "./InstagramIcon";
import {
  BUSINESS_INFO,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-tile-anim",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [selectedCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative border-t border-[#292929] bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#292929] pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FF2020]" />
              <span className="font-alt text-xs font-semibold uppercase tracking-[0.28em] text-[#FF2020]">
                VISUAL ARCHIVE
              </span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.75rem,6vw,5rem)] leading-[0.9] tracking-[0.03em] text-white">
              INSIDE THE FIGHT CLUB.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <p className="max-w-md font-sans text-xs leading-relaxed text-[#A0A0A0] sm:text-sm lg:text-right">
              Editorial placeholder showcase until official Southpaw Fight Club
              photography is uploaded. Follow daily updates on Instagram.
            </p>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#292929] bg-[#121212] px-4 py-2 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:border-[#FF2020]"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-[#FF2020]" />
              {BUSINESS_INFO.instagramHandle}
            </a>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Gallery Categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`border px-4 py-2 font-alt text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                  isSelected
                    ? "border-[#FF2020] bg-[#FF2020] text-white"
                    : "border-[#292929] bg-[#121212] text-[#A0A0A0] hover:border-white hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry Columns Layout */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, idx) => {
            const aspectClass =
              item.aspect === "tall"
                ? "aspect-[3/4]"
                : item.aspect === "wide"
                  ? "aspect-[16/10]"
                  : "aspect-[4/3]";

            return (
              <div
                key={item.id}
                className="gallery-tile-anim break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className="group relative block w-full overflow-hidden border border-[#292929] bg-[#121212] text-left transition-colors duration-300 hover:border-[#FF2020]"
                >
                  <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                    {/* Expand Icon */}
                    <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center border border-[#292929] bg-[#080808]/85 text-white opacity-0 transition-all duration-300 group-hover:border-[#FF2020] group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </span>

                    {/* Bottom Caption */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <span className="block font-alt text-[10px] font-semibold uppercase tracking-[0.24em] text-[#FF2020]">
                        {item.category}
                      </span>
                      <span className="mt-1 block font-heading text-lg font-semibold uppercase tracking-[0.06em] text-white">
                        {item.title}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col border border-[#292929] bg-[#121212]"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-[#292929] px-5 py-3.5">
                <div>
                  <span className="font-alt text-[10px] font-semibold uppercase tracking-[0.24em] text-[#FF2020]">
                    {activeItem.category}
                  </span>
                  <h3 className="font-heading text-base font-semibold uppercase tracking-[0.08em] text-white">
                    {activeItem.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="flex h-9 w-9 items-center justify-center border border-[#292929] bg-[#171717] text-white transition-colors hover:border-[#FF2020] hover:text-[#FF2020]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Image Stage */}
              <div className="relative aspect-[16/10] w-full bg-[#080808]">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              </div>

              {/* Bottom Controls */}
              <div className="flex items-center justify-between border-t border-[#292929] px-5 py-3">
                <span className="font-alt text-xs uppercase tracking-[0.2em] text-[#A0A0A0]">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label="Previous image"
                    className="flex h-9 w-9 items-center justify-center border border-[#292929] bg-[#171717] text-white transition-colors hover:border-[#FF2020]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="Next image"
                    className="flex h-9 w-9 items-center justify-center border border-[#292929] bg-[#171717] text-white transition-colors hover:border-[#FF2020]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
