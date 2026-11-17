"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/redux/store";
import { fetchAllGalleryImages } from "@/store/redux/slices/gallerySlice";
import { X, ChevronLeft, ChevronRight, Images } from "lucide-react";
import HeroSection from "@/app/components/HeroSection";

const GalleryImagesPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { images, loading, error } = useSelector((state: RootState) => state.gallery);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchAllGalleryImages());
  }, [dispatch]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") setIsOpen(false);
      if (e.key === "ArrowRight") setPhotoIndex((prev) => (prev + 1) % images.length);
      if (e.key === "ArrowLeft") {
        setPhotoIndex((prev) => (prev + images.length - 1) % images.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, images.length]);

  if (error) return <p className="py-10 text-center text-crimson">{error}</p>;

  return (
    <div className="min-h-screen bg-cream">
      <HeroSection
        subtitle="BHARAT BHARTI"
        title="Photo Gallery"
        description="Moments from our programmes, gatherings, and community work across India."
        icon={<Images className="h-5 w-5 text-navy" aria-hidden />}
      />

      <section className="section-shell bg-white">
        <div className="container-trust">
          {loading ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-56 animate-pulse rounded-xl bg-stone-200" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {images.map((item, index) => {
                const imageSrc = item.imageUrl;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="group img-frame aspect-[4/3]"
                    onClick={() => {
                      if (!imageSrc) return;
                      setPhotoIndex(index);
                      setIsOpen(true);
                    }}
                    aria-label={`Open gallery image ${index + 1}`}
                  >
                    {imageSrc ? (
                      <img
                        src={imageSrc}
                        alt={item.file_name || `Gallery image ${index + 1}`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-cream-dark text-muted">
                        Image unavailable
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {isOpen && images.length > 0 ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
          <div className="relative max-h-full max-w-full">
            {images[photoIndex].imageUrl ? (
              <img
                src={images[photoIndex].imageUrl}
                alt={images[photoIndex].file_name || "Gallery Image"}
                className="max-h-[85vh] max-w-[92vw] rounded-lg object-contain"
              />
            ) : null}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 rounded-full bg-black/60 p-2 text-white"
              aria-label="Close gallery"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => setPhotoIndex((prev) => (prev + images.length - 1) % images.length)}
              className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => setPhotoIndex((prev) => (prev + 1) % images.length)}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default GalleryImagesPage;
