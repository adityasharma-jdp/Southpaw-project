"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, UserCheck } from "lucide-react";
import { InstagramIcon } from "./InstagramIcon";
import {
  BUSINESS_INFO,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/lib/constants";
import type { ProgramOption } from "@/lib/validation";

gsap.registerPlugin(ScrollTrigger);

interface TrainerProps {
  onSelectPersonalTraining?: (program: ProgramOption) => void;
}

export function Trainer({ onSelectPersonalTraining }: TrainerProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".trainer-image-reveal",
        { clipPath: "inset(0% 100% 0% 0%)", opacity: 0.6 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".trainer-text-stagger",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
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

  const handleTrainerFormClick = () => {
    if (onSelectPersonalTraining) {
      onSelectPersonalTraining("Personal Training");
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      if (window.__lenis) {
        window.__lenis.scrollTo(contactEl, { offset: -72 });
      } else {
        contactEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="trainer"
      ref={sectionRef}
      className="relative border-t border-[#292929] bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Copy */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="trainer-text-stagger flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FF2020]" />
              <span className="font-alt text-xs font-semibold uppercase tracking-[0.28em] text-[#FF2020]">
                HEAD TRAINER
              </span>
            </div>

            <h2 className="trainer-text-stagger mt-5 font-display text-[clamp(3rem,6vw,5.25rem)] leading-[0.9] tracking-[0.03em] text-white">
              {BUSINESS_INFO.headTrainer.headline}
            </h2>

            <div className="trainer-text-stagger mt-8 flex flex-wrap items-center gap-4 border-y border-[#292929] py-5">
              <div>
                <p className="font-alt text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A0A0A0]">
                  NAME
                </p>
                <p className="mt-1 font-display text-4xl tracking-[0.06em] text-white">
                  {BUSINESS_INFO.headTrainer.name}
                </p>
              </div>
              <div className="h-10 w-[1px] bg-[#292929]" aria-hidden="true" />
              <div>
                <p className="font-alt text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A0A0A0]">
                  DESIGNATION
                </p>
                <p className="mt-1 inline-flex items-center gap-2 font-heading text-2xl font-semibold tracking-[0.12em] text-[#FF2020]">
                  <UserCheck className="h-5 w-5" />
                  {BUSINESS_INFO.headTrainer.designation}
                </p>
              </div>
            </div>

            <p className="trainer-text-stagger mt-7 max-w-xl font-sans text-base leading-relaxed text-[#A0A0A0]">
              {BUSINESS_INFO.headTrainer.bio}
            </p>

            {/* Trainer CTAs */}
            <div className="trainer-text-stagger mt-10 flex flex-wrap items-center gap-4">
              <motion.a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.trainerEnquiry)}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2.5 bg-[#FF2020] px-7 py-4 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#E60019]"
              >
                TRAIN WITH AADITYA
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>

              <button
                type="button"
                onClick={handleTrainerFormClick}
                className="inline-flex items-center gap-2 border border-[#292929] bg-[#121212] px-6 py-4 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-white transition-colors hover:border-[#FF2020]"
              >
                BOOK AN ENQUIRY
              </button>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#292929] px-5 py-4 font-alt text-xs font-semibold uppercase tracking-[0.18em] text-[#A0A0A0] transition-colors hover:border-white hover:text-white"
              >
                <InstagramIcon className="h-4 w-4 text-[#FF2020]" />
                {BUSINESS_INFO.instagramHandle}
              </a>
            </div>
          </div>

          {/* Right: Trainer Portrait Placeholder */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="trainer-image-reveal relative aspect-[3/4] w-full overflow-hidden border border-[#292929] bg-[#121212]">
              <Image
                src={BUSINESS_INFO.headTrainer.image}
                alt="Head Trainer Aaditya (PTI) portrait placeholder at Southpaw Fight Club"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-85" />

              <div className="absolute top-4 right-4 border border-[#292929] bg-[#080808]/90 px-3 py-1.5 backdrop-blur-sm">
                <span className="font-alt text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A0A0A0]">
                  PORTRAIT PLACEHOLDER
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 border-t border-[#292929] pt-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <p className="font-display text-3xl tracking-[0.06em] text-white">
                      {BUSINESS_INFO.headTrainer.name}
                    </p>
                    <p className="font-heading text-xs font-semibold uppercase tracking-[0.25em] text-[#FF2020]">
                      HEAD TRAINER • {BUSINESS_INFO.headTrainer.designation}
                    </p>
                  </div>
                  <span className="h-2.5 w-2.5 bg-[#FF2020]" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
