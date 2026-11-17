"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/redux/store";
import { fetchTestimonials } from "@/store/redux/slices/testimonialSlice";
import { AnimatedTestimonials, Testimonial } from "./AnimatedTestimonials";
import SectionHeading from "@/app/ui/SectionHeading";

export default function OfficeBearersSection() {
  const dispatch = useDispatch<AppDispatch>();
  const { testimonials, loading, error } = useSelector(
    (state: RootState) => state.testimonials
  );

  useEffect(() => {
    dispatch(fetchTestimonials());
  }, [dispatch]);

  if (error) {
    return <p className="py-10 text-center text-crimson">{error}</p>;
  }

  if (loading) {
    return (
      <section className="section-shell bg-white">
        <div className="container-trust">
          <SectionHeading title="Office Bearers" />
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-10 md:grid-cols-2">
            <div className="h-80 animate-pulse rounded-2xl bg-stone-200" />
            <div className="space-y-4">
              <div className="h-6 w-40 animate-pulse rounded bg-stone-200" />
              <div className="h-4 w-32 animate-pulse rounded bg-stone-200" />
              <div className="h-20 w-full animate-pulse rounded bg-stone-200" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!testimonials.length) return null;

  const mappedTestimonials: Testimonial[] = testimonials.map((t) => ({
    id: t.id,
    name: t.title,
    designation: t.designation || "",
    quote: t.quotes || "No quote available",
    src: t.imageUrl || "",
    twitter: t.twitter,
    facebook: t.facebook,
    gmail: t.gmail,
  }));

  return (
    <section className="section-shell bg-white">
      <div className="container-trust">
        <SectionHeading title="Office Bearers" />
        <AnimatedTestimonials testimonials={mappedTestimonials} />
      </div>
    </section>
  );
}
