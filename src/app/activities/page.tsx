"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { ArrowRight, Sparkles } from "lucide-react";
import { AppDispatch, RootState } from "@/store/redux/store";
import { fetchAllActivities } from "@/store/redux/slices/activitySlice";
import { createSlug } from "@/app/lib/uilts";
import { activityOrEventImageUrl } from "@/app/lib/imageHelper";
import ActivitiesHero from "@/app/components/ActivitiesHero";
import SectionHeading from "@/app/ui/SectionHeading";
import activityPageData from "@/data/activities.json";

const INITIAL_VISIBLE_COUNT = 6;

export default function ActivitiesPage() {
  const dispatch = useDispatch<AppDispatch>();

  const { activities, loading, error } = useSelector(
    (state: RootState) => state.activities
  );

  const hasActivities = activities.length > 0;
  const [showAll, setShowAll] = useState(false);
  const visibleActivities = showAll
    ? activities
    : activities.slice(0, INITIAL_VISIBLE_COUNT);

  useEffect(() => {
    dispatch(fetchAllActivities());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <ActivitiesHero
        subtitle={activityPageData.hero.subtitle}
        title={activityPageData.hero.title}
        description={activityPageData.hero.description}
      />

      <section className="section-shell bg-white">
        <div className="container-trust">
        <SectionHeading
          eyebrow={activityPageData.overview.eyebrow}
          title={activityPageData.overview.title}
          description={activityPageData.overview.description}
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {activityPageData.highlights.map((highlight) => (
            <div key={highlight.title} className="card-trust p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-crimson">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-ink">
                {highlight.title}
              </h3>
              <p className="text-base leading-[1.8] text-muted">
                {highlight.description}
              </p>
            </div>
          ))}
        </div>
        </div>
      </section>

      <section className="section-shell bg-cream">
        <div className="container-trust">
        <SectionHeading
          eyebrow="Featured Initiatives"
          title={activityPageData.journey.title}
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {loading ? (
            Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-3xl border border-gray-200 bg-gray-100 p-4"
              >
                <div className="h-56 rounded-2xl bg-gray-200" />
                <div className="mt-4 h-6 w-3/4 rounded bg-gray-200" />
                <div className="mt-3 h-4 w-full rounded bg-gray-200" />
                <div className="mt-2 h-4 w-5/6 rounded bg-gray-200" />
              </div>
            ))
          ) : error || !hasActivities ? (
            <div className="rounded-2xl border border-orange-100 bg-[#fffaf5] p-6 text-[#5E6FA6] lg:col-span-3">
              <p className="text-lg font-semibold text-gray-900">
                Activities are being updated.
              </p>
              <p className="mt-2 text-base leading-[1.8]">
                {error ||
                  "The activity list is unavailable right now. Please check back soon for upcoming programmes and initiatives."}
              </p>
            </div>
          ) : (
            visibleActivities.map((activity, index) => {
              const imageSrc = activityOrEventImageUrl(activity) || activity.imageUrl;
              const slug = createSlug(activity.title, activity.id);

              return (
                <Link
                  key={activity.id}
                  href={`/activities/${slug}`}
                  className="card-trust group overflow-hidden"
                >
                  <div className="relative overflow-hidden">
                    {imageSrc ? (
                      <Image
                        src={imageSrc}
                        alt={activity.title}
                        width={600}
                        height={360}
                        priority={index === 0}
                        className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-60 w-full items-center justify-center bg-gray-100 text-gray-500">
                        No image available
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent p-4 text-white">
                      <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] backdrop-blur-sm">
                        Activity
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4 p-5">
                    <h4 className="text-xl font-bold text-ink">
                      {activity.title}
                    </h4>
                    {(activity.date ||
                      activity.end_date ||
                      activity.start_time ||
                      activity.end_time ||
                      activity.venue) && (
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-muted">
                        {(activity.date || activity.end_date) && (
                          <span>
                            Date:{" "}
                            {activity.end_date &&
                            activity.date &&
                            activity.end_date !== activity.date
                              ? `${activity.date} - ${activity.end_date}`
                              : activity.date || activity.end_date}
                          </span>
                        )}
                        {(activity.start_time || activity.end_time) && (
                          <span>
                            Time:{" "}
                            {[activity.start_time, activity.end_time]
                              .filter(Boolean)
                              .join(" - ")}
                          </span>
                        )}
                        {activity.venue && <span>Venue: {activity.venue}</span>}
                      </div>
                    )}
                    <p className="line-clamp-4 whitespace-pre-wrap break-words text-base leading-[1.8] text-muted">
                      {activity.description || "Explore this initiative to learn more about its impact and purpose."}
                    </p>
                    <span className="inline-flex items-center gap-2 font-semibold text-crimson">
                      View details
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              );
            })
          )}
        </div>

        {!loading && !error && activities.length > INITIAL_VISIBLE_COUNT && !showAll ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="btn btn-primary"
            >
              Show more
            </button>
          </div>
        ) : null}

        <div className="card-trust mt-16 grid gap-6 p-6 md:grid-cols-3 md:p-8">
          {activityPageData.journey.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-base leading-[1.9] text-muted sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>
        </div>
      </section>
    </div>
  );
}
