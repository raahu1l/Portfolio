
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="border-t border-[#30312b]">
      <div className="mx-auto flex w-[min(1460px,calc(100%-48px))] flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">

        {/* Identity */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold tracking-tight text-[#f2f0e9]">
            RW
          </p>
          <p className="mt-1 text-xs text-[#85847b]">
            Built with curiosity & code.
          </p>
        </motion.div>

        {/* Copyright and back to top */}
        <div className="flex items-center justify-between gap-5 sm:justify-end">
          <p className="text-[11px] text-[#85847b]">
            © 2026 Rahul Walawalkar. All rights reserved.
          </p>

          <motion.a
            href="#home"
            aria-label="Back to top"
            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#30312b] text-[#a09f95] transition-colors hover:border-[#e9a34b]/50 hover:text-[#e9a34b]"
          >
            <ArrowUp size={16} />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
