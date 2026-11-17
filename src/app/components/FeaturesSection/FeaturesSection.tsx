"use client";

import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/redux/store";
import { fetchFeatures } from "@/store/redux/slices/featuresSlice";
import SectionHeading from "@/app/ui/SectionHeading";

export default function FeaturesSection() {
  const dispatch = useDispatch<AppDispatch>();
  const { features, loading, error } = useSelector((state: RootState) => state.features);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  useEffect(() => {
    dispatch(fetchFeatures());
  }, [dispatch]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDown(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const FeatureCard = ({ feature }: { feature: any }) => (
    <article className="card-trust h-full p-6">
      <div className="mb-4 h-14 w-14">
        {feature.imageUrl ? (
          <img
            src={feature.imageUrl}
            alt=""
            className="h-14 w-14 object-contain"
          />
        ) : (
          <div className="h-14 w-14 rounded-full bg-cream-dark" />
        )}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-ink">{feature.title}</h3>
      <p className="whitespace-pre-wrap break-words leading-7 text-muted">{feature.description}</p>
    </article>
  );

  return (
    <section className="section-shell bg-white">
      <div className="container-trust">
        <SectionHeading title="Serving the Nation with Pride" />

        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {Array(4)
              .fill(0)
              .map((_, idx) => (
                <div key={idx} className="card-trust animate-pulse p-6">
                  <div className="mb-4 h-14 w-14 rounded-full bg-stone-200" />
                  <div className="mb-2 h-6 w-3/4 rounded bg-stone-200" />
                  <div className="h-4 w-full rounded bg-stone-200" />
                </div>
              ))}
          </div>
        ) : error ? (
          <p className="py-10 text-center text-crimson">{error}</p>
        ) : features.length <= 4 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {features.map((feature, index) => (
              <FeatureCard key={feature.id ?? index} feature={feature} />
            ))}
          </div>
        ) : (
          <div
            ref={scrollRef}
            className="scrollbar-hide flex cursor-grab gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory active:cursor-grabbing"
            onMouseDown={handleMouseDown}
            onMouseLeave={() => setIsDown(false)}
            onMouseUp={() => setIsDown(false)}
            onMouseMove={(e) => {
              if (!isDown || !scrollRef.current) return;
              e.preventDefault();
              const x = e.pageX - scrollRef.current.offsetLeft;
              scrollRef.current.scrollLeft = scrollLeft - (x - startX);
            }}
          >
            {features.map((feature, index) => (
              <div key={feature.id ?? index} className="w-full max-w-sm shrink-0 snap-center md:w-[48%]">
                <FeatureCard feature={feature} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
