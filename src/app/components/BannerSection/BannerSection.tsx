"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, HeartHandshake } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/redux/store";
import { fetchBanners } from "@/store/redux/slices/bannerSlice";
import { getImageSource } from "@/app/lib/uilts";

export default function BannerSection() {
  const dispatch = useDispatch<AppDispatch>();
  const { banners, loading, error } = useSelector((state: RootState) => state.banners);
  const reduceMotion = useReducedMotion();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [loadedImages, setLoadedImages] = useState<{ [key: number]: boolean }>({});
  const [errorImages, setErrorImages] = useState<{ [key: number]: boolean }>({});
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    dispatch(fetchBanners());
  }, [dispatch]);

  useEffect(() => {
    if (banners.length <= 1 || paused || reduceMotion) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [banners.length, paused, reduceMotion]);

  const goTo = (index: number) => {
    if (!banners.length) return;
    setCurrentIndex((index + banners.length) % banners.length);
  };

  return (
    <section
      id="banner-section"
      className="relative h-[420px] overflow-hidden sm:h-[480px] md:h-[560px] lg:h-[620px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Bharat Bharati highlights"
    >
      {(loading || banners.length === 0) && (
        <div className="absolute inset-0 animate-pulse bg-navy-soft" />
      )}

      {banners.map((banner: any, index: number) => {
        const imageSrc = getImageSource(banner);
        const bannerKey =
          banner.id ??
          banner.imageUrl ??
          banner.cloudinary_url ??
          banner.file_name ??
          `banner-${index}`;

        return (
          <div
            key={bannerKey}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={index !== currentIndex}
          >
            {imageSrc && !errorImages[index] ? (
              <img
                src={imageSrc}
                alt={banner.title || "Bharat Bharati banner"}
                className={`h-full w-full object-cover ${loadedImages[index] ? "block" : "hidden"}`}
                onLoad={() => setLoadedImages((prev) => ({ ...prev, [index]: true }))}
                onError={() => setErrorImages((prev) => ({ ...prev, [index]: true }))}
              />
            ) : (
              <div className="h-full w-full bg-navy-deep" />
            )}
          </div>
        );
      })}

      {error ? (
        <div className="absolute inset-0 flex items-center justify-center bg-navy-deep text-white">
          {error}
        </div>
      ) : null}

      <div className="absolute inset-0 bg-gradient-to-r from-[#041c33]/88 via-[#041c33]/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#041c33]/50 via-transparent to-[#041c33]/20" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-4 pb-16 sm:items-center sm:px-6 sm:pb-0 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-white"
          >
            <p className="eyebrow !text-gold">Bharat Bharati Trust</p>
            <h1 className="mt-3 text-[1.7rem] font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl !text-white">
              Dedicated to Rashtriya Ekatmata
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/85 sm:text-base md:text-lg text-white">
              A people-first movement for national unity, cultural pride, and community
              service across India.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/aboutUs" className="btn btn-primary">
                Who We Are
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/donation" className="btn btn-secondary">
                <HeartHandshake className="h-4 w-4" />
                Donate
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {banners.length > 1 ? (
        <>
          <button
            type="button"
            onClick={() => goTo(currentIndex - 1)}
            className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 md:flex"
            aria-label="Previous banner"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => goTo(currentIndex + 1)}
            className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 md:flex"
            aria-label="Next banner"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {banners.map((banner: any, index: number) => (
              <button
                key={banner.id ?? index}
                type="button"
                onClick={() => goTo(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentIndex}
              />
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}
