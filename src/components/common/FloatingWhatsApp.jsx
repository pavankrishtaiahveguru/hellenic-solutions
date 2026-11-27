"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_NUMBER } from "@/utils/whatsapp";

export default function FloatingWhatsApp() {
  return (
    <div className="group fixed bottom-[18px] right-[18px] z-50 flex items-center gap-3 sm:bottom-6 sm:right-6">
      <span className="hidden translate-x-2 rounded-lg border border-[#1B344D] bg-[#071321] px-3 py-2 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat with us
      </span>
      <motion.a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.28)] ring-1 ring-white/15 transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(37,211,102,0.4)]"
      >
        <FaWhatsapp size={28} aria-hidden="true" />
      </motion.a>
    </div>
  );
}
