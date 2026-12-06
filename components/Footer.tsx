"use client";

import { motion } from "framer-motion";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "./InstagramIcon";
import {
  BUSINESS_INFO,
  MEMBERSHIP_PLANS,
  NAV_ITEMS,
  TRAINING_PROGRAMS,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/lib/constants";

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative border-t border-[#292929] bg-[#080808] pt-16 pb-10">
      {/* Subtle animated neon red separator */}
      <div className="relative mb-14 overflow-hidden">
        <div className="h-[1px] w-full bg-[#292929]" />
        <motion.div
          aria-hidden="true"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ repeat: Infinity, duration: 5.5, ease: "linear" }}
          className="absolute top-0 left-0 h-[1px] w-1/3 bg-gradient-to-r from-transparent via-[#FF2020] to-transparent"
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="relative flex h-9 w-9 items-center justify-center border border-[#292929] bg-[#121212]">
                <span className="h-3.5 w-3.5 bg-[#FF2020]" />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-2xl tracking-[0.14em] text-white">
                  SOUTHPAW
                </span>
                <span className="font-alt text-[9px] font-semibold tracking-[0.34em] text-[#A0A0A0] uppercase">
                  FIGHT CLUB
                </span>
              </div>
            </a>

            <p className="mt-5 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-[#FF2020]">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="mt-3 max-w-xs font-sans text-sm leading-relaxed text-[#A0A0A0]">
              {BUSINESS_INFO.category} in {BUSINESS_INFO.location}. Led by Head
              Trainer {BUSINESS_INFO.headTrainer.name} (
              {BUSINESS_INFO.headTrainer.designation}).
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Southpaw Fight Club"
                className="flex h-10 w-10 items-center justify-center border border-[#292929] bg-[#121212] text-white transition-colors hover:border-[#FF2020] hover:text-[#FF2020]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Southpaw Fight Club"
                className="flex h-10 w-10 items-center justify-center border border-[#292929] bg-[#121212] text-white transition-colors hover:border-[#FF2020] hover:text-[#FF2020]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                aria-label="Call Southpaw Fight Club"
                className="flex h-10 w-10 items-center justify-center border border-[#292929] bg-[#121212] text-white transition-colors hover:border-[#FF2020] hover:text-[#FF2020]"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.25em] text-white">
              NAVIGATION
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="font-sans text-sm text-[#A0A0A0] transition-colors hover:text-[#FF2020]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs Column */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.25em] text-white">
              TRAINING PROGRAMS
            </h3>
            <ul className="mt-5 space-y-3">
              {TRAINING_PROGRAMS.map((program) => (
                <li key={program.id}>
                  <a
                    href="#programs"
                    className="font-sans text-sm text-[#A0A0A0] transition-colors hover:text-[#FF2020]"
                  >
                    {program.title}
                  </a>
                </li>
              ))}
            </ul>

            <h3 className="mt-7 font-heading text-xs font-semibold uppercase tracking-[0.25em] text-white">
              MEMBERSHIPS
            </h3>
            <ul className="mt-3 space-y-2">
              {MEMBERSHIP_PLANS.map((plan) => (
                <li key={plan.id}>
                  <a
                    href="#membership"
                    className="font-sans text-sm text-[#A0A0A0] transition-colors hover:text-[#FF2020]"
                  >
                    {plan.name} — {plan.price}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Column */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.25em] text-white">
              CONTACT
            </h3>
            <ul className="mt-5 space-y-4 font-sans text-sm text-[#A0A0A0]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF2020]" />
                <span>{BUSINESS_INFO.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FF2020]" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-white transition-colors hover:text-[#FF2020]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#FF2020]" />
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <InstagramIcon className="h-4 w-4 shrink-0 text-[#FF2020]" />
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {BUSINESS_INFO.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#292929] pt-8 text-xs text-[#A0A0A0] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="font-alt uppercase tracking-[0.2em] text-[#A0A0A0]">
            STRENGTH. DISCIPLINE. PRECISION. CONFIDENCE.
          </p>
        </div>
      </div>
    </footer>
  );
}
