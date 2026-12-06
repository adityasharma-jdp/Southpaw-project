"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { InstagramIcon } from "./InstagramIcon";
import {
  BUSINESS_INFO,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/lib/constants";
import type { MembershipOption, ProgramOption } from "@/lib/validation";
import { InquiryForm } from "./InquiryForm";

gsap.registerPlugin(ScrollTrigger);

interface ContactProps {
  selectedMembership: MembershipOption;
  onMembershipChange: (membership: MembershipOption) => void;
  selectedProgram: ProgramOption;
  onProgramChange: (program: ProgramOption) => void;
}

export function Contact({
  selectedMembership,
  onMembershipChange,
  selectedProgram,
  onProgramChange,
}: ContactProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-anim",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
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

  const mapsSearchUrl =
    "https://www.google.com/maps/search/?api=1&query=Naultha,+Panipat,+Haryana,+India";

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative border-t border-[#292929] bg-[#080808] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#292929] pb-10 md:flex-row md:items-end">
          <div>
            <div className="contact-anim flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#FF2020]" />
              <span className="font-alt text-xs font-semibold uppercase tracking-[0.28em] text-[#FF2020]">
                GET IN TOUCH
              </span>
            </div>
            <h2 className="contact-anim mt-4 font-display text-[clamp(2.75rem,6vw,5rem)] leading-[0.9] tracking-[0.03em] text-white">
              STEP INTO SOUTHPAW.
            </h2>
          </div>

          <p className="contact-anim max-w-md font-sans text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
            Connect directly by phone, WhatsApp, Instagram, or submit an
            enquiry form to start your training in Naultha, Panipat.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Details & Location */}
          <div className="contact-anim space-y-6 lg:col-span-5">
            <div className="border border-[#292929] bg-[#121212] p-7 sm:p-8">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.25em] text-[#FF2020]">
                OFFICIAL CLUB DETAILS
              </p>
              <h3 className="mt-2 font-display text-3xl tracking-[0.05em] text-white">
                SOUTHPAW FIGHT CLUB
              </h3>

              <div className="mt-7 space-y-5 border-t border-[#292929] pt-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#292929] bg-[#080808]">
                    <MapPin className="h-4 w-4 text-[#FF2020]" />
                  </div>
                  <div>
                    <p className="font-alt text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]">
                      LOCATION
                    </p>
                    <p className="mt-1 font-sans text-sm text-white">
                      {BUSINESS_INFO.location}
                    </p>
                  </div>
                </div>

                {/* Click-to-call Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#292929] bg-[#080808]">
                    <Phone className="h-4 w-4 text-[#FF2020]" />
                  </div>
                  <div>
                    <p className="font-alt text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]">
                      PHONE
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1 inline-block font-heading text-lg font-medium tracking-wider text-white transition-colors hover:text-[#FF2020]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#292929] bg-[#080808]">
                    <InstagramIcon className="h-4 w-4 text-[#FF2020]" />
                  </div>
                  <div>
                    <p className="font-alt text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]">
                      INSTAGRAM
                    </p>
                    <a
                      href={BUSINESS_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 font-sans text-sm text-white transition-colors hover:text-[#FF2020]"
                    >
                      {BUSINESS_INFO.instagramHandle}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct CTAs */}
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <motion.a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex items-center justify-center gap-2 bg-[#FF2020] px-5 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#E60019]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WHATSAPP US
                </motion.a>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 border border-[#292929] bg-[#080808] px-5 py-3.5 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:border-[#FF2020]"
                >
                  <Phone className="h-4 w-4 text-[#FF2020]" />
                  CALL NOW
                </a>
              </div>
            </div>

            {/* Verified Location Panel (no unverified map pinpoint coordinates) */}
            <div className="relative overflow-hidden border border-[#292929] bg-[#121212] p-7 sm:p-8">
              <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-50" />
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="font-alt text-[11px] font-semibold uppercase tracking-[0.25em] text-[#FF2020]">
                    LOCATION &amp; DIRECTIONS
                  </span>
                  <MapPin className="h-4 w-4 text-[#FF2020]" />
                </div>
                <p className="mt-3 font-heading text-xl font-semibold uppercase tracking-[0.06em] text-white">
                  {BUSINESS_INFO.location}
                </p>
                <p className="mt-2 font-sans text-xs leading-relaxed text-[#A0A0A0]">
                  Located in Naultha, Panipat, Haryana. Contact us via WhatsApp
                  or phone for exact landmark directions before visiting.
                </p>
                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 border border-[#292929] bg-[#080808] px-4 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:border-[#FF2020]"
                >
                  VIEW NAULTHA ON GOOGLE MAPS
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FF2020]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Functional Inquiry Form */}
          <div className="contact-anim lg:col-span-7">
            <InquiryForm
              membership={selectedMembership}
              onMembershipChange={onMembershipChange}
              program={selectedProgram}
              onProgramChange={onProgramChange}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
