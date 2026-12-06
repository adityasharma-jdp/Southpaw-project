"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check } from "lucide-react";
import { MEMBERSHIP_PLANS, buildWhatsAppUrl } from "@/lib/constants";
import type { MembershipOption } from "@/lib/validation";

gsap.registerPlugin(ScrollTrigger);

interface MembershipProps {
  onSelectMembership?: (plan: MembershipOption) => void;
}

export function Membership({ onSelectMembership }: MembershipProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".membership-card-reveal",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.16,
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

  const handleFormSelect = (optionValue: string) => {
    if (onSelectMembership) {
      onSelectMembership(optionValue as MembershipOption);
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
      id="membership"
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
                OFFICIAL PLANS
              </span>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.75rem,6vw,5rem)] leading-[0.9] tracking-[0.03em] text-white">
              CLUB MEMBERSHIP
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
            Straightforward, transparent membership options with direct access
            to Southpaw Fight Club in Naultha, Panipat.
          </p>
        </div>

        {/* 2 Official Membership Cards */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {MEMBERSHIP_PLANS.map((plan) => (
            <motion.div
              key={plan.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              className={`membership-card-reveal relative flex flex-col justify-between border p-8 sm:p-10 ${
                plan.featured
                  ? "border-[#FF2020] bg-[#171717]"
                  : "border-[#292929] bg-[#171717]"
              }`}
            >
              {/* Top Accent Bar for Featured Plan */}
              {plan.featured && (
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#FF2020]" />
              )}

              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-heading text-sm font-semibold uppercase tracking-[0.25em] text-[#FF2020]">
                    {plan.name}
                  </span>
                  <span className="border border-[#292929] bg-[#121212] px-3 py-1 font-alt text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]">
                    {plan.duration}
                  </span>
                </div>

                {/* Official Price */}
                <div className="mt-6 flex items-baseline gap-3 border-b border-[#292929] pb-7">
                  <span className="font-display text-6xl tracking-[0.03em] text-white sm:text-7xl">
                    {plan.price}
                  </span>
                  <span className="font-alt text-sm font-medium uppercase tracking-[0.18em] text-[#A0A0A0]">
                    / {plan.duration}
                  </span>
                </div>

                <p className="mt-6 font-sans text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
                  {plan.description}
                </p>

                <ul className="mt-7 space-y-3.5">
                  {plan.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 font-sans text-sm text-white"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center border border-[#FF2020]/60 bg-[#FF2020]/10">
                        <Check className="h-3 w-3 text-[#FF2020]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="mt-10 flex flex-col gap-3">
                <motion.a
                  href={buildWhatsAppUrl(plan.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex w-full items-center justify-center gap-2.5 bg-[#FF2020] px-6 py-4 text-center font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#E60019] sm:text-sm"
                >
                  {plan.ctaLabel}
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </motion.a>

                <button
                  type="button"
                  onClick={() => handleFormSelect(plan.optionValue)}
                  className="flex w-full items-center justify-center border border-[#292929] bg-[#121212] px-6 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#A0A0A0] transition-colors hover:border-white hover:text-white"
                >
                  SUBMIT ENQUIRY FORM
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
