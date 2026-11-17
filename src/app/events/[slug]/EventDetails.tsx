"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/redux/store";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, CircleStop, X } from "lucide-react";
import {
  fetchEventById,
  fetchEvents,
} from "@/store/redux/slices/eventSlice";
import { createSlug } from "@/app/lib/uilts";
import {
  activityOrEventImageUrl,
  getGalleryRecordImages,
} from "@/app/lib/imageHelper";
import EventsHero from "@/app/components/EventsHero";
import LeadershipTeam from "@/app/components/LeadershipTeam/LeadershipTeam";
import eventsPageData from "@/data/events.json";

type GalleryImage = {
  id?: string | number;
  url: string;
  file_name?: string;
};

const formatToAmPm = (time?: string) => {
  if (!time) return "";
  const value = time.trim();
  const match = value.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
  if (!match) return value;

  const hours = Number(match[1]);
  const minutes = match[2];
  if (Number.isNaN(hours) || hours < 0 || hours > 23) return value;

  const suffix = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  return `${hour12}:${minutes} ${suffix}`;
};

const matchesEventSlug = (title: string, id: number | string, slug: string) =>
  String(id) === slug || createSlug(title, id) === slug;

const Skeleton = () => (
  <div className="animate-pulse flex flex-col gap-4 w-full">
    <div className="h-6 bg-gray-300 rounded w-3/4 mx-auto"></div>
    <div className="h-6 bg-gray-300 rounded w-1/2 mx-auto"></div>
    <div className="h-80 bg-gray-300 rounded w-full"></div>
    <div className="h-6 bg-gray-300 rounded w-full"></div>
    <div className="h-6 bg-gray-300 rounded w-5/6"></div>
    <div className="h-6 bg-gray-300 rounded w-4/6"></div>
  </div>
);

const EventDetails = () => {
  const { slug } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const slugValue = Array.isArray(slug) ? slug[0] : slug;
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const { events, selectedEvent, loading, error } = useSelector(
    (state: RootState) => state.events
  );

  const matchedEvent = slugValue
    ? events.find((item) => matchesEventSlug(item.title, item.id, slugValue))
    : undefined;

  const event =
    selectedEvent &&
    matchedEvent &&
    String(selectedEvent.id) === String(matchedEvent.id)
      ? selectedEvent
      : matchedEvent;

  const otherImages = (
    event ? getGalleryRecordImages(event) : []
  ) as GalleryImage[];

  useEffect(() => {
    dispatch(fetchEvents());
  }, [dispatch]);

  useEffect(() => {
    if (!slugValue || !events.length) return;

    const matched = events.find((item) =>
      matchesEventSlug(item.title, item.id, slugValue)
    );

    if (matched) {
      dispatch(fetchEventById(matched.id));
    }
  }, [dispatch, events, slugValue]);

  useEffect(() => {
    setIsOpen(false);
    setPhotoIndex(0);
  }, [slugValue]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (keyboardEvent: KeyboardEvent) => {
      if (keyboardEvent.key === "Escape") setIsOpen(false);
      else if (keyboardEvent.key === "ArrowRight" && otherImages.length) {
        setPhotoIndex((prev) => (prev + 1) % otherImages.length);
      } else if (keyboardEvent.key === "ArrowLeft" && otherImages.length) {
        setPhotoIndex(
          (prev) => (prev + otherImages.length - 1) % otherImages.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, otherImages.length]);

  if (loading) return <Skeleton />;

  if (error)
    return <div className="text-center text-xl text-red-500 mt-10">{error}</div>;

  const otherEvents = events.filter(
    (item) => !slugValue || !matchesEventSlug(item.title, item.id, slugValue)
  );
  const eventDate =
    event?.end_date &&
    event?.event_date &&
    event.end_date !== event.event_date
      ? `${event.event_date} - ${event.end_date}`
      : event?.event_date;

  const eventTime =
    event?.start_time || event?.end_time
      ? [event.start_time, event.end_time]
          .map((time) => formatToAmPm(time))
          .filter(Boolean)
          .join(" - ")
      : formatToAmPm(event?.event_time);

  const eventImageSrc = event
    ? activityOrEventImageUrl(event) || event.imageUrl
    : null;

  const handleImageClick = (index: number) => {
    setPhotoIndex(index);
    setIsOpen(true);
  };

  if (!event)
    return (
      <div className="min-h-screen bg-white px-4 py-16 text-center text-gray-700">
        <div className="mx-auto max-w-2xl rounded-2xl border border-orange-100 bg-[#fffaf5] p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0040A0]">
            Event unavailable
          </p>
          <h1 className="mt-4 text-3xl font-bold text-[#D62828]">
            No event found
          </h1>
          <p className="mt-4 text-base leading-[1.8] text-[#5E6FA6]">
            The requested event could not be loaded right now. Please return to the events list and try again.
          </p>
          <a
            href="/events"
            className="mt-6 inline-flex items-center rounded-full bg-[#D62828] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b71f1f]"
          >
            Back to events
          </a>
        </div>
      </div>
    );

  return (
    <>
      <EventsHero
        subtitle={eventsPageData.hero.subtitle}
        title={eventsPageData.hero.title}
        description={eventsPageData.hero.description}
      />
      <div className="min-h-screen bg-white px-4 sm:px-6 md:px-12 lg:px-20 xl:px-32 py-6 flex justify-center">
        <div className="w-full max-w-7xl">
          <div className="text-center mt-2">
            <p
              className="text-black text-base sm:text-lg md:text-xl font-semibold opacity-70"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              {eventsPageData.overview.eyebrow}
            </p>
            <div className="w-26 h-1 mt-2 mb-4 rounded-full bg-gradient-to-r from-[#FF9933] via-white to-[#138808] mx-auto"></div>
          </div>

          <h1
            className="text-black text-center font-bold mt-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            {event.title}
          </h1>

          {(eventDate || eventTime || event.venue) && (
            <div
              className="mt-5 flex flex-wrap justify-center gap-5 text-sm sm:text-base"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              {eventDate && (
                <span className=" text-orange-700 text-base sm:text-lg font-semibold transition duration-300">
                  Date: {eventDate}
                </span>
              )}
              {eventTime && (
                <span className=" text-blue-700 text-base sm:text-lg font-semibold transition duration-300">
                  Time: {eventTime}
                </span>
              )}
              {event.venue && (
                <span className=" text-green-700 text-base sm:text-lg font-semibold transition duration-300">
                  Venue: {event.venue}
                </span>
              )}
            </div>
          )}

          <div className="w-full flex flex-col lg:flex-row items-center lg:items-start gap-10 mt-10">
            <div className="w-full lg:w-1/2 flex justify-center">
              {eventImageSrc ? (
                <Image
                  src={eventImageSrc}
                  alt={event.title}
                  width={700}
                  height={500}
                  unoptimized
                  className="h-auto w-full max-w-[650px] object-cover"
                />
              ) : (
                <div className="text-gray-500">No image available</div>
              )}
            </div>

            <div className="lg:w-1/2 w-full flex flex-col ">
              {event.description ? (
                <p className="mb-4 max-w-[120ch] whitespace-pre-wrap break-words text-sm leading-relaxed text-gray-600 sm:text-base md:text-lg">
                  {event.description}
                </p>
              ) : null}

              <div className="mt-5">
                <h3 className="text-lg font-bold text-gray-800 mb-3">
                  Celebrate Events:
                </h3>
                <div className="flex flex-col gap-3">
                  {otherEvents.map((other) => (
                    <Link
                      key={other.id}
                      href={`/events/${createSlug(other.title, other.id)}`}
                      className="flex items-center gap-3 text-orange-500 hover:text-blue-600 text-base sm:text-lg font-semibold transition duration-300"
                    >
                      <span className="p-2 rounded-full hover:bg-blue-100 transition duration-300">
                        <CircleStop size={20} className="hover:text-blue-600" />
                      </span>
                      {other.title}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {otherImages.length > 0 && (
            <section className="mt-12">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                {otherImages.map((img, idx) => (
                  <button
                    key={img.id ?? `event-gallery-${idx}`}
                    type="button"
                    className="h-40 w-full overflow-hidden rounded-lg"
                    onClick={() => handleImageClick(idx)}
                    aria-label={`Open gallery image ${idx + 1}`}
                  >
                    <img
                      src={img.url}
                      alt={img.file_name || `${event.title} image ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </section>
          )}

          {isOpen && otherImages.length > 0 ? (
            <div
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
              onClick={() => setIsOpen(false)}
            >
              <div
                className="relative max-h-full max-w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={otherImages[photoIndex].url}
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
                    setPhotoIndex(
                      (prev) => (prev + otherImages.length - 1) % otherImages.length
                    )
                  }
                  className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white hover:bg-black/80"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPhotoIndex((prev) => (prev + 1) % otherImages.length)
                  }
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white hover:bg-black/80"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
      <LeadershipTeam />
    </>
  );
};

export default EventDetails;
