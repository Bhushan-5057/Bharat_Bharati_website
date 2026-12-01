"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { AppDispatch, RootState } from "@/store/redux/store";
import { fetchAllGalleryImages } from "@/store/redux/slices/gallerySlice";
import SectionHeading from "@/app/ui/SectionHeading";

const MAX_PREVIEW_IMAGES = 12;

const getEvenPreviewCount = (total: number, max = MAX_PREVIEW_IMAGES) => {
  if (total <= 0) return 0;
  if (total === 1) return 1;
  const capped = Math.min(total, max);
  return capped % 2 === 0 ? capped : capped - 1;
};

export default function MediaPressSection() {
  const dispatch = useDispatch<AppDispatch>();
  const { images, loading, error } = useSelector((state: RootState) => state.gallery);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchAllGalleryImages());
  }, [dispatch]);

  const previewImages = useMemo(() => {
    const withUrl = images.filter((item) => Boolean(item.imageUrl));
    const count = getEvenPreviewCount(withUrl.length);
    return withUrl.slice(0, count);
  }, [images]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen || previewImages.length === 0) return;
      if (e.key === "Escape") setIsOpen(false);
      if (e.key === "ArrowRight") {
        setPhotoIndex((prev) => (prev + 1) % previewImages.length);
      }
      if (e.key === "ArrowLeft") {
        setPhotoIndex((prev) => (prev + previewImages.length - 1) % previewImages.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, previewImages.length]);

  if (error) return null;
  if (!loading && previewImages.length === 0) return null;

  return (
    <section className="section-shell bg-cream">
      <div className="container-trust">
        <SectionHeading
          eyebrow="BHARAT BHARTI"
          title="Media / Press Coverage"
          description="Moments from our programmes, gatherings, and community work across India."
        />

        {loading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-56 animate-pulse rounded-xl bg-stone-200" />
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {previewImages.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className="group img-frame aspect-[4/3]"
                  onClick={() => {
                    setPhotoIndex(index);
                    setIsOpen(true);
                  }}
                  aria-label={`Open media image ${index + 1}`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.file_name || `Media image ${index + 1}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <Link href="/gallery/photos" className="btn btn-primary">
                Show More
              </Link>
            </div>
          </>
        )}
      </div>

      {isOpen && previewImages.length > 0 ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
          <div className="relative max-h-full max-w-full">
            {previewImages[photoIndex]?.imageUrl ? (
              <img
                src={previewImages[photoIndex].imageUrl}
                alt={previewImages[photoIndex].file_name || "Media Image"}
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
            {previewImages.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setPhotoIndex((prev) => (prev + previewImages.length - 1) % previewImages.length)
                  }
                  className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoIndex((prev) => (prev + 1) % previewImages.length)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
