"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Landmark } from "lucide-react";

type HeroSectionProps = {
  subtitle?: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  compact?: boolean;
};

export default function HeroSection({
  subtitle = "BHARAT BHARTI",
  title,
  description = "Building a stronger, more united India through culture, service, and community action.",
  icon,
  compact = false,
}: HeroSectionProps) {
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : 0.5;

  return (
    <section
      className={`relative overflow-hidden px-4 sm:px-6 lg:px-10 ${
        compact ? "py-12 sm:py-14 md:py-16" : "py-14 sm:py-16 md:py-20 lg:py-24"
      }`}
      style={{
        background:
          "linear-gradient(160deg, #fff4e8 0%, #fbf8f3 42%, #eef7ef 100%)",
      }}
    >
      <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-[#ff9933]/12 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-16 h-52 w-52 rounded-full bg-[#138808]/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          className="mb-5 flex items-center justify-center text-[var(--ink-soft)]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: 0 }}
        >
          <span className="hidden h-px w-10 bg-[var(--border)] sm:block" />
          <div className="mx-3 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-white shadow-sm">
            {icon ?? <Landmark className="h-5 w-5 text-navy" aria-hidden />}
          </div>
          <span className="hidden h-px w-10 bg-[var(--border)] sm:block" />
        </motion.div>

        <motion.p
          className="eyebrow mb-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: 0.05 }}
        >
          {subtitle}
        </motion.p>

        <motion.h1
          className="heading-page"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: 0.1 }}
        >
          {title}
        </motion.h1>

        <motion.div
          className="mt-5 flex justify-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: 0.16 }}
        >
          <div
            className="mx-auto mt-4 h-1 w-24 rounded-full"
            style={{
              background:
                "linear-gradient(to right, #FF9933, #FFFFFF, #138808)",
            }}
          />
        </motion.div>

        {description ? (
          <motion.p
            className="mx-auto mt-6 max-w-3xl text-base leading-[1.8] text-muted sm:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration, delay: 0.2 }}
          >
            {description}
          </motion.p>
        ) : null}

        <motion.div
          className="mt-8 flex justify-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration, delay: 0.28 }}
        >
          <ArrowDown
            className="h-5 w-5 text-crimson motion-safe:animate-bounce"
            aria-hidden
          />
        </motion.div>
      </div>
    </section>
  );
}
