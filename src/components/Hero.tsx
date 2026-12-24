
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Rocket,
  ImageOff,
} from "lucide-react";

export default function Hero() {
  const imageRef = useRef<HTMLImageElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const reduceMotion = useReducedMotion();

  // Detect an image that loaded before React attached its event handler.
  useEffect(() => {
    const img = imageRef.current;

    if (img?.complete && img.naturalWidth > 0) {
      setImageLoaded(true);
    } else if (img?.complete && img.naturalWidth === 0) {
      setImageError(true);
    }
  }, []);

  // Reusable entrance animation.
  const reveal = (delay: number) => ({
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        delay: reduceMotion ? 0 : delay,
        ease: "easeOut" as const,
      },
    },
  });

  // Word-by-word heading reveal.
  const firstLine = "I build practical software that solves";
  const highlightedLine = "real problems.";

  const renderWords = (text: string, startDelay: number) =>
    text.split(" ").map((word, index) => (
      <span
        key={`${word}-${index}`}
        className="mr-[0.22em] inline-block overflow-hidden align-bottom pb-[0.08em]"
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
            delay: reduceMotion ? 0 : startDelay + index * 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      </span>
    ));

  return (
    <section className="relative isolate flex min-h-[calc(100svh-82px)] items-center overflow-hidden py-8 lg:py-10">

      {/* Ambient background lighting */}
      <motion.div
        animate={
          reduceMotion
            ? {}
            : {
                opacity: [0.4, 0.75, 0.4],
                scale: [1, 1.08, 1],
              }
        }
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-[#e9a34b]/[0.07] blur-[130px]"
      />

      <motion.div
        animate={
          reduceMotion
            ? {}
            : { opacity: [0.25, 0.55, 0.25] }
        }
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#e9a34b]/[0.05] blur-[120px]"
      />

      <div className="mx-auto grid w-[min(1480px,calc(100%-64px))] grid-cols-1 items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">

        {/* LEFT: Introduction */}
        <div className="relative z-10 max-w-[550px]">

          {/* Tagline */}
          <motion.div
            variants={reveal(0.15)}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 rounded-full border border-[#383830] bg-[#191a17]/80 px-3.5 py-1.5 text-sm text-[#d8d5cc] backdrop-blur"
          >
            <span className="h-2 w-2 rounded-full bg-[#e9a34b] shadow-[0_0_10px_#e9a34b]" />
            IT Student · Builder · Problem Solver
          </motion.div>

          {/* Word-by-word heading */}
          <h1
            aria-label={`${firstLine} ${highlightedLine}`}
            className="mt-6 text-[clamp(2.5rem,4vw,4.25rem)] font-bold leading-[1.12] tracking-[-0.045em]"
          >
            <span aria-hidden="true">
              {renderWords(firstLine, 0.45)}
            </span>

            {" "}

            <span className="relative inline-block text-[#e9a34b]">
              <span aria-hidden="true">
                {renderWords(highlightedLine, 1.55)}
              </span>

              {/* Animated underline */}
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion ? 0 : 2.15,
                  ease: "easeOut",
                }}
                className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-[#e9a34b]/70"
              />
            </span>
          </h1>

          {/* Description */}
          <motion.p
            variants={reveal(2.25)}
            initial="hidden"
            animate="visible"
            className="muted mt-6 max-w-[510px] text-base leading-7"
          >
            A 3rd-year IT student at Goa College of Engineering.
            I enjoy turning ideas into working tools, exploring how
            systems work, and learning by building, breaking, and
            improving them.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={reveal(2.55)}
            initial="hidden"
            animate="visible"
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="/projects"
              whileHover={reduceMotion ? {} : { y: -3, scale: 1.02 }}
              whileTap={reduceMotion ? {} : { scale: 0.97 }}
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#e9a34b] px-5 py-3 font-semibold text-[#17130d] shadow-[0_6px_25px_rgba(233,163,75,0.12)] transition-colors hover:bg-[#f5b866]"
            >
              <Rocket size={17} />
              View My Work
              <ArrowRight size={17} />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={reduceMotion ? {} : { y: -3 }}
              whileTap={reduceMotion ? {} : { scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-xl border border-[#55544d] px-5 py-3 transition-colors hover:border-[#e9a34b] hover:text-[#e9a34b]"
            >
              Let's Connect
              <ArrowRight size={16} />
            </motion.a>
          </motion.div>
        </div>

        {/* RIGHT: Landscape workspace image */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  x: 30,
                  clipPath: "inset(0 0 0 12%)",
                }
          }
          animate={{
            opacity: 1,
            x: 0,
            clipPath: "inset(0 0 0 0)",
          }}
          transition={{
            duration: reduceMotion ? 0 : 1,
            delay: reduceMotion ? 0 : 0.25,
            ease: "easeOut",
          }}
          className="group relative"
        >
          {/* Warm image glow */}
          <div className="absolute -inset-3 -z-10 rounded-[28px] bg-[#e9a34b]/[0.08] blur-2xl transition-all duration-700 group-hover:bg-[#e9a34b]/[0.14]" />

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[#454239] bg-[#191a17]">

            {/* Loading and error fallback */}
            {!imageLoaded && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#29251e] via-[#191a17] to-[#302318]">
                {imageError ? (
                  <>
                    <ImageOff size={30} className="text-[#e9a34b]" />
                    <p className="text-sm text-gray-400">
                      Workspace image unavailable
                    </p>
                  </>
                ) : (
                  <div className="h-1 w-20 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      animate={reduceMotion ? {} : { x: [-80, 80] }}
                      transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="h-full w-1/2 rounded-full bg-[#e9a34b]"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Workspace image */}
            <motion.img
              ref={imageRef}
              src="/images/workspace.png"
              alt="Developer workspace with a laptop displaying code"
              onLoad={() => {
                setImageLoaded(true);
                setImageError(false);
              }}
              onError={() => {
                setImageError(true);
                setImageLoaded(false);
                console.error("Failed to load /images/workspace.png");
              }}
              initial={false}
              animate={{
                opacity: imageLoaded ? 1 : 0,
                scale: imageLoaded || reduceMotion ? 1 : 1.04,
              }}
              whileHover={reduceMotion ? {} : { scale: 1.025 }}
              transition={{
                duration: reduceMotion ? 0 : 0.9,
                ease: "easeOut",
              }}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Cinematic overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/5" />

            {/* Image caption */}
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
              <p className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                Build. Learn. Ship. Repeat.
              </p>
              <p className="mt-1.5 text-sm text-gray-300">
                Turning ideas into working software.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#featured-projects"
        aria-label="Scroll to featured projects"
        animate={reduceMotion ? {} : { y: [0, 6, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 items-center justify-center rounded-full border border-[#383830] p-2 text-[#e9a34b] transition-colors hover:border-[#e9a34b] lg:flex"
      >
        <ArrowDown size={17} />
      </motion.a>
    </section>
  );
}
