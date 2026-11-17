"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { ArrowRight } from "lucide-react";
import { RootState, AppDispatch } from "@/store/redux/store";
import { fetchEvents } from "@/store/redux/slices/eventSlice";
import { createSlug } from "@/app/lib/uilts";
import { activityOrEventImageUrl } from "@/app/lib/imageHelper";
import EventsHero from "@/app/components/EventsHero";
import SectionHeading from "@/app/ui/SectionHeading";
import LeadershipTeam from "../components/LeadershipTeam/LeadershipTeam";
import eventsPageData from "@/data/events.json";

const INITIAL_VISIBLE_COUNT = 6;

const EventsPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { events, loading, error } = useSelector(
    (state: RootState) => state.events
  );
  const eventList = Array.isArray(events) ? events : [];
  const hasEvents = eventList.length > 0;
  const [showAll, setShowAll] = useState(false);
  const visibleEvents = showAll
    ? eventList
    : eventList.slice(0, INITIAL_VISIBLE_COUNT);

  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <EventsHero
        subtitle={eventsPageData.hero.subtitle}
        title={eventsPageData.hero.title}
        description={eventsPageData.hero.description}
      />

      <section className="section-shell bg-white">
        <div className="container-trust">
          <SectionHeading
            eyebrow={eventsPageData.overview.eyebrow}
            title={eventsPageData.overview.title}
          />

          <div className="grid gap-6 md:grid-cols-2">
            {eventsPageData.overview.paragraphs.map((paragraph) => (
              <div key={paragraph} className="card-trust p-6">
                <p className="text-base leading-[1.85] text-muted sm:text-lg">
                  {paragraph}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell bg-cream">
        <div className="container-trust">
          <SectionHeading
            eyebrow="Featured Events"
            title={eventsPageData.hero.title}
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
            ) : error || !hasEvents ? (
              <div className="rounded-2xl border border-orange-100 bg-[#fffaf5] p-6 text-[#5E6FA6] lg:col-span-3">
                <p className="text-lg font-semibold text-gray-900">
                  Events are being updated.
                </p>
                <p className="mt-2 text-base leading-[1.8]">
                  {error ||
                    "The event list is unavailable right now. Please check back soon for upcoming programmes and gatherings."}
                </p>
              </div>
            ) : (
              visibleEvents.map((event, index) => {
                const imageSrc =
                  activityOrEventImageUrl(event) || event.imageUrl;
                const slug = createSlug(event.title, event.id);
                const eventDate =
                  event.end_date &&
                  event.event_date &&
                  event.end_date !== event.event_date
                    ? `${event.event_date} - ${event.end_date}`
                    : event.event_date || event.end_date;
                const eventTime =
                  event.start_time || event.end_time
                    ? [event.start_time, event.end_time]
                        .filter(Boolean)
                        .join(" - ")
                    : event.event_time;

                return (
                  <Link
                    key={event.id}
                    href={`/events/${slug}`}
                    className="card-trust group overflow-hidden"
                  >
                    <div className="relative overflow-hidden">
                      {imageSrc ? (
                        <Image
                          src={imageSrc}
                          alt={event.title}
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
                          Event
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4 p-5">
                      <h4 className="text-xl font-bold text-ink">
                        {event.title}
                      </h4>
                      {(eventDate || eventTime || event.venue) && (
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-muted">
                          {eventDate && <span>Date: {eventDate}</span>}
                          {eventTime && <span>Time: {eventTime}</span>}
                          {event.venue && <span>Venue: {event.venue}</span>}
                        </div>
                      )}
                      <p className="line-clamp-4 whitespace-pre-wrap break-words text-base leading-[1.8] text-muted">
                        {event.description ||
                          "Explore this gathering to learn more about its purpose and how to take part."}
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

          {!loading && !error && eventList.length > INITIAL_VISIBLE_COUNT && !showAll ? (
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
        </div>
      </section>

      <LeadershipTeam />
    </div>
  );
};

export default EventsPage;
