"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Dumbbell,
  Flame,
  Shield,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Target,
  Flame,
  Dumbbell,
  Shield,
  TrendingUp,
  Users,
} as const;

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".why-item-anim",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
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
  }, []);

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className="relative border-t border-[#292929] bg-[#121212] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#292929] pb-10 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FF2020]" />
              <span className="font-alt text-xs font-semibold uppercase tracking-[0.28em] text-[#FF2020]">
                THE STANDARD
              </span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.75rem,6vw,5rem)] leading-[0.9] tracking-[0.03em] text-white">
              BUILT ON DISCIPLINE.
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
            Every detail at Southpaw Fight Club is shaped around effort,
            coaching focus, and consistent personal improvement.
          </p>
        </div>

        {/* 6 Editorial Cards */}
        <div className="mt-14 grid grid-cols-1 gap-px bg-[#292929] border border-[#292929] md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <div
                key={item.number}
                className="why-item-anim group flex flex-col justify-between bg-[#171717] p-8 transition-colors duration-300 hover:bg-[#121212]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-xs font-semibold tracking-[0.25em] text-[#FF2020]">
                      {item.number}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center border border-[#292929] bg-[#080808] text-[#A0A0A0] transition-colors group-hover:border-[#FF2020] group-hover:text-[#FF2020]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-8 font-display text-3xl tracking-[0.04em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#A0A0A0]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 h-[2px] w-8 bg-[#292929] transition-all duration-300 group-hover:w-16 group-hover:bg-[#FF2020]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
