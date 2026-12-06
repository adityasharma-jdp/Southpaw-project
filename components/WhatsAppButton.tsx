"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_MESSAGES, buildWhatsAppUrl } from "@/lib/constants";

export function WhatsAppButton() {
  return (
    <motion.a
      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Southpaw Fight Club on WhatsApp"
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.35 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-2.5 border border-[#FF2020] bg-[#121212]/95 px-4 py-3 text-white shadow-2xl backdrop-blur-md transition-colors hover:bg-[#FF2020] sm:right-7 sm:bottom-7"
    >
      <MessageCircle className="h-5 w-5 text-[#FF2020] group-hover:text-white" />
      <span className="hidden font-heading text-xs font-semibold uppercase tracking-[0.2em] sm:inline">
        WHATSAPP
      </span>
    </motion.a>
  );
}
