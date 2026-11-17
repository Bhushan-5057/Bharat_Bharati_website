"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/app/ui/SectionHeading";

const stats = [
  {
    value: 50000,
    suffix: "+",
    label: "Lives Impacted",
    description: "Citizens engaged across the nation",
  },
  {
    value: 50,
    suffix: "+",
    label: "Events Organized",
    description: "Cultural programs and activities annually",
  },
  {
    value: 25,
    suffix: "",
    label: "States",
    description: "Active presence across India",
  },
  {
    value: 16,
    suffix: "+",
    label: "Years",
    description: "Of dedicated service to the nation",
  },
];

function formatCount(value: number) {
  return value.toLocaleString("en-IN");
}

function StatCard({
  value,
  suffix,
  label,
  description,
}: (typeof stats)[number]) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCount(value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        const duration = 1200;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(value * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <article ref={ref} className="card-trust p-6 text-center sm:p-8">
      <div className="text-3xl font-bold text-navy sm:text-4xl">
        {formatCount(count)}
        {suffix}
      </div>
      <h3 className="mt-3 text-lg font-bold text-crimson">{label}</h3>
      <p className="mt-1 text-sm text-muted">{description}</p>
    </article>
  );
}

export default function ImpactStats() {
  return (
    <section className="section-shell bg-cream">
      <div className="container-trust">
        <SectionHeading title="Our Impact by Numbers" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
