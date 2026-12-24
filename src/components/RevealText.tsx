
"use client";

import { motion, useReducedMotion } from "framer-motion";

interface RevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  highlight?: string;
}

export default function RevealText({
  text,
  className = "",
  delay = 0,
  highlight,
}: RevealTextProps) {
  const reduceMotion = useReducedMotion();

  const words = text.split(" ");

  return (
    <span
      className={`inline ${className}`}
      aria-label={text}
    >
      <span className="sr-only">{text}</span>

      <span aria-hidden="true">
        {words.map((word, index) => {
          const isHighlighted = word === highlight;

          return (
            <span
              key={`${word}-${index}`}
              className="inline-block overflow-hidden align-top mr-[0.22em] pb-[0.08em]"
            >
              <motion.span
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : "110%",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.65,
                  delay: reduceMotion ? 0 : delay + index * 0.11,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block ${
                  isHighlighted ? "text-[#e9a34b]" : ""
                }`}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
