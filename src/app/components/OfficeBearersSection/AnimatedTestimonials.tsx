"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Twitter, Facebook, Mail } from "lucide-react";

export type Testimonial = {
  id: number | string;
  quote: string;
  name: string;
  designation: string;
  src: string;
  twitter?: string;
  facebook?: string;
  gmail?: string;
};

export const AnimatedTestimonials = ({
  testimonials,
}: {
  testimonials: Testimonial[];
}) => {
  const [active, setActive] = useState(0);

  const handleNext = () => setActive((prev) => (prev + 1) % testimonials.length);
  const handlePrev = () =>
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const current = testimonials[active];
  if (!current) return null;

  return (
    <div className="mx-auto max-w-5xl">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            {current.src ? (
              <img
                src={current.src}
                alt={current.name}
                draggable={false}
                className="h-[75%] w-[75%] object-cover rounded-2xl"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted">
                No image available
              </div>
            )}
          </div>
        </div>

        <div className="text-center md:text-left">
          <div>
            <h3 className="text-2xl font-bold text-ink">{current.name}</h3>
            <p className="mt-1 text-sm font-medium text-saffron">{current.designation}</p>
            {current.quote ? (
              <p className="mt-5 whitespace-pre-wrap break-words text-base leading-8 text-muted md:text-lg">
                {current.quote}
              </p>
            ) : null}

            <div className="mt-5 flex justify-center gap-3 md:justify-start">
              {current.twitter ? (
                <a href={current.twitter} target="_blank" rel="noopener noreferrer" aria-label={`${current.name} on X`}>
                  <Twitter className="h-5 w-5 text-navy transition hover:text-crimson" />
                </a>
              ) : null}
              {current.facebook ? (
                <a href={current.facebook} target="_blank" rel="noopener noreferrer" aria-label={`${current.name} on Facebook`}>
                  <Facebook className="h-5 w-5 text-navy transition hover:text-crimson" />
                </a>
              ) : null}
              {current.gmail ? (
                <a href={`mailto:${current.gmail}`} aria-label={`Email ${current.name}`}>
                  <Mail className="h-5 w-5 text-navy transition hover:text-crimson" />
                </a>
              ) : null}
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-3 md:justify-start">
            <button
              type="button"
              onClick={handlePrev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-white text-ink transition hover:border-navy"
              aria-label="Previous office bearer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-white text-ink transition hover:border-navy"
              aria-label="Next office bearer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
