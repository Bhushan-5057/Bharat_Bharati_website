"use client";

import React, { useEffect, useState } from "react";
import { nbasectionimages } from "@/app/lib/uilts";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SectionHeading from "@/app/ui/SectionHeading";

const NbaSection = () => {
  const [shuffledImages, setShuffledImages] = useState<typeof nbasectionimages>([]);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const shuffled = [...nbasectionimages].sort(() => Math.random() - 0.5);
    setShuffledImages(shuffled);
  }, []);

  const handleImageClick = (index: number) => {
    setPhotoIndex(index);
    setIsOpen(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") setIsOpen(false);
      if (e.key === "ArrowRight") {
        setPhotoIndex((prev) => (prev + 1) % shuffledImages.length);
      }
      if (e.key === "ArrowLeft") {
        setPhotoIndex((prev) => (prev + shuffledImages.length - 1) % shuffledImages.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, shuffledImages.length]);

  return (
    <section className="section-shell overflow-hidden bg-navy-soft">
      <div className="container-trust">
        <SectionHeading
          eyebrow="NBA"
          title="National Board of Accreditation"
          description="A meaningful meeting with Dr. Anil Sahastrabudhe, Chairman - NBA"
        />

        <div className="mx-auto mb-10 max-w-4xl space-y-4 text-[1.05rem] leading-[1.8] text-muted">
          <p>
            I express my sincere gratitude and humility for being honoured by Dr. Anil Sahastrabudhe
            ji, Chairman, National Board of Accreditation (NBA) alongwith Dr. Anil Kumar Nassa,
            Member Secretary, NBA, who felicitated us with bouquets and shawls.
          </p>
          <p>
            It was a meaningful, purposeful and enlightening meeting with Dr. Sahastrabudhe at his
            office recently.
          </p>
          <p>
            I, along with Dr. Vinay Patrale, All India President of Bharat Bharti, and Dr. Jagannath
            Soin visited his office to discuss about an ambitious plan to organise a Mega Conference
            in Delhi on Aug 03, 2023, which will be called Bharat Ek Atmta Sammelan.
          </p>
          <p>
            This Conference is intended to bring all diverse linguistic communities of different
            states and regions of India living in Delhi NCR together on one platform to create
            harmony & to symbolise unity in the diversity.
          </p>
          <p>
            Dr. Anil Sahastrabudhe, who is also the chairman of NBTE and NAAC assured his full
            support for this Conference. AICTE NBA INDIAN OBSERVER POST
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4">
          {shuffledImages.map((item, index) => (
            <button
              key={item.img}
              type="button"
              className="group img-frame aspect-[4/3] w-full"
              onClick={() => handleImageClick(index)}
              aria-label={`Open gallery image ${index + 1}`}
            >
              <img
                src={item.img}
                alt={`NBA meeting photograph ${index + 1}`}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {isOpen && shuffledImages.length > 0 ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setIsOpen(false)}
        >
          <div className="relative max-h-full max-w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={shuffledImages[photoIndex].img}
              alt={`Gallery image ${photoIndex + 1}`}
              className="max-h-[85vh] max-w-[92vw] rounded-lg object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
              aria-label="Close gallery"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() =>
                setPhotoIndex((prev) => (prev + shuffledImages.length - 1) % shuffledImages.length)
              }
              className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white hover:bg-black/80"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => setPhotoIndex((prev) => (prev + 1) % shuffledImages.length)}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white hover:bg-black/80"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default NbaSection;
