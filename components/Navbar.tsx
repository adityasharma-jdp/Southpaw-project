"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "./InstagramIcon";
import {
  BUSINESS_INFO,
  NAV_ITEMS,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from "@/lib/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    setTimeout(() => {
      if (window.__lenis) {
        window.__lenis.scrollTo(target as HTMLElement, { offset: -72 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#080808]/95 backdrop-blur-md border-b border-[#292929]"
            : "bg-gradient-to-b from-[#080808]/85 via-[#080808]/40 to-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand Logo */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label="Southpaw Fight Club Home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center border border-[#292929] bg-[#121212] transition-colors group-hover:border-[#FF2020]">
              <span className="h-3.5 w-3.5 bg-[#FF2020] transition-transform duration-300 group-hover:scale-110" />
              <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 border-r border-b border-[#FF2020]" />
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

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative py-2 font-alt text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-[#A0A0A0] hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF2020]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Southpaw Fight Club Instagram"
              className="flex h-9 w-9 items-center justify-center border border-[#292929] text-[#A0A0A0] transition-colors hover:border-[#FF2020] hover:text-white"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-[#FF2020] px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#E60019]"
            >
              JOIN THE CLUB
              <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex lg:hidden h-11 w-11 items-center justify-center border border-[#292929] bg-[#121212] text-white transition-colors hover:border-[#FF2020]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5 text-[#FF2020]" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080808]/98 px-6 pt-28 pb-10 backdrop-blur-xl lg:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile Navigation Links" className="flex flex-col">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleMobileNav(item.href);
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.3 }}
                    className={`flex items-baseline justify-between border-b border-[#292929] py-4 font-display text-4xl tracking-[0.08em] transition-colors ${
                      isActive ? "text-[#FF2020]" : "text-white hover:text-[#FF2020]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-alt text-xs tracking-[0.2em] text-[#A0A0A0]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="mt-8 space-y-4">
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 bg-[#FF2020] px-6 py-4 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#E60019]"
              >
                JOIN THE CLUB ON WHATSAPP
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="flex items-center justify-between border border-[#292929] bg-[#121212] px-4 py-3 text-xs text-[#A0A0A0]">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-white hover:text-[#FF2020]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#FF2020]" />
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#FF2020]"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-[#FF2020]" />
                  Instagram
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
