
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="border-t border-[#30312b]">
      <div className="mx-auto flex w-[min(1460px,calc(100%-48px))] flex-col gap-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:py-6">

        {/* Identity */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
          className="flex items-center gap-3"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#39382f] bg-[#191a17]">
            <span className="font-mono text-xs font-bold tracking-tight text-[#e9a34b]">
              RW
            </span>
          </div>

          <p className="text-xs text-[#85847b]">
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
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-[#30312b] px-2.5 font-mono text-[10px] font-medium tracking-wide text-[#a09f95] transition-colors hover:border-[#e9a34b]/50 hover:text-[#e9a34b]"
          >
            TOP
            <ArrowUp size={12} />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
