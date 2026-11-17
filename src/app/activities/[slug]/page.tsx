"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/redux/store";
import {
    fetchActivityById,
    fetchAllActivities,
} from "@/store/redux/slices/activitySlice";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { createSlug } from "@/app/lib/uilts";
import {
    activityOrEventImageUrl,
    getGalleryRecordImages,
} from "@/app/lib/imageHelper";
import ActivitiesHero from "@/app/components/ActivitiesHero";
import activityPageData from "@/data/activities.json";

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

export default function ActivityDetailsPage() {
    const { slug } = useParams<{ slug?: string | string[] }>();
    const dispatch = useDispatch<AppDispatch>();

    const { activities, selectedActivity, loading, error } = useSelector(
        (state: RootState) => state.activities
    );

    const slugValue = Array.isArray(slug) ? slug[0] : slug;
    const [photoIndex, setPhotoIndex] = useState(0);
    const [isOpen, setIsOpen] = useState(false);

    const matchedActivity = slugValue
        ? activities.find(
            (activity) => createSlug(activity.title, activity.id) === slugValue
        )
        : undefined;

    const activity =
        selectedActivity &&
        matchedActivity &&
        String(selectedActivity.id) === String(matchedActivity.id)
            ? selectedActivity
            : matchedActivity;

    const otherImages = (
        activity ? getGalleryRecordImages(activity) : []
    ) as GalleryImage[];

    useEffect(() => {
        dispatch(fetchAllActivities());
    }, [dispatch]);

    useEffect(() => {
        if (!slugValue || !activities.length) return;

        const matched = activities.find(
            (item) => createSlug(item.title, item.id) === slugValue
        );

        if (matched) {
            dispatch(fetchActivityById(matched.id));
        }
    }, [activities, dispatch, slugValue]);

    useEffect(() => {
        setIsOpen(false);
        setPhotoIndex(0);
    }, [slugValue]);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false);
            else if (event.key === "ArrowRight" && otherImages.length) {
                setPhotoIndex((prev) => (prev + 1) % otherImages.length);
            } else if (event.key === "ArrowLeft" && otherImages.length) {
                setPhotoIndex(
                    (prev) => (prev + otherImages.length - 1) % otherImages.length
                );
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, otherImages.length]);

    if (loading)
        return (
            <div
                className="min-h-screen bg-white px-4 sm:px-6 md:px-12 lg:px-20 xl:px-32 py-6 flex justify-center"
                style={{ fontFamily: "var(--font-outfit)" }}
            >
                <div className="w-full max-w-7xl animate-pulse space-y-6">
                    <div className="h-6 w-3/4 bg-gray-300 rounded mx-auto" />
                    <div className="h-10 w-1/2 bg-gray-300 rounded mx-auto" />
                    <div className="flex flex-col lg:flex-row gap-10 mt-6">
                        <div className="w-full lg:w-1/2 h-64 bg-gray-300 rounded-2xl" />
                        <div className="w-full lg:w-1/2 space-y-4">
                            <div className="h-4 bg-gray-300 rounded w-full" />
                            <div className="h-4 bg-gray-300 rounded w-full" />
                            <div className="h-4 bg-gray-300 rounded w-5/6" />
                            <div className="h-4 bg-gray-300 rounded w-3/4" />
                        </div>
                    </div>
                </div>
            </div>
        );

    if (error) return <div className="p-6 text-red-600">{error}</div>;
    if (!activity)
        return (
            <div className="min-h-screen bg-white px-4 py-16 text-center text-gray-700">
                <div className="mx-auto max-w-2xl rounded-2xl border border-orange-100 bg-[#fffaf5] p-8 shadow-sm">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0040A0]">
                        Activity unavailable
                    </p>
                    <h1 className="mt-4 text-3xl font-bold text-[#D62828]">
                        No activity found
                    </h1>
                    <p className="mt-4 text-base leading-[1.8] text-[#5E6FA6]">
                        The requested activity could not be loaded right now. Please return to the activities list and try again.
                    </p>
                    <a
                        href="/activities"
                        className="mt-6 inline-flex items-center rounded-full bg-[#D62828] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b71f1f]"
                    >
                        Back to activities
                    </a>
                </div>
            </div>
        );

    const activityStartDate = activity.date || activity.event_date;
    const activityDate =
        activity.end_date &&
        activityStartDate &&
        activity.end_date !== activityStartDate
            ? `${activityStartDate} - ${activity.end_date}`
            : activityStartDate;
    const activityTime =
        activity.start_time || activity.end_time
            ? [activity.start_time, activity.end_time]
                .map((time) => formatToAmPm(time))
                .filter(Boolean)
                .join(" - ")
            : formatToAmPm(activity.event_time || activity.time);

    const activityImageSrc =
        activityOrEventImageUrl(activity) || activity.imageUrl;
    const relatedActivities = activities
        .filter((item) => item.id !== activity.id)
        .slice(0, 3);

    const handleImageClick = (index: number) => {
        setPhotoIndex(index);
        setIsOpen(true);
    };

    return (
        <>
            <ActivitiesHero
                subtitle={activityPageData.hero.subtitle}
                title={activityPageData.hero.title}
                description={activityPageData.hero.description}
            />
            <div
                className="relative min-h-screen px-4 sm:px-6 md:px-12 lg:px-20 xl:px-32 py-6 flex justify-center"
                style={{ fontFamily: "var(--font-outfit)" }}
            >
                <div className="w-full max-w-7xl">
                    <h1 className="text-black text-center mt-2 text-base sm:text-lg md:text-xl font-semibold opacity-70">
                        Activity Details
                        <div className="w-26 h-1 mt-2 mb-4 rounded-full bg-gradient-to-r from-[#FF9933] via-white to-[#138808] mx-auto"></div>
                    </h1>

                    <h1 className="text-black text-center font-bold mt-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
                        {activity.title}
                    </h1>

                    {(activityDate || activityTime || activity.venue) && (
                        <div
                            className="mt-5 flex flex-wrap justify-center gap-5 text-sm sm:text-base"
                            style={{ fontFamily: "var(--font-outfit)" }}
                        >
                            {activityDate && (
                                <span className="text-orange-700 text-base sm:text-lg font-semibold transition duration-300">
                                    Date: {activityDate}
                                </span>
                            )}
                            {activityTime && (
                                <span className="text-blue-700 text-base sm:text-lg font-semibold transition duration-300">
                                    Time: {activityTime}
                                </span>
                            )}
                            {activity.venue && (
                                <span className="text-green-700 text-base sm:text-lg font-semibold transition duration-300">
                                    Venue: {activity.venue}
                                </span>
                            )}
                        </div>
                    )}

                    <div className="w-full flex flex-col lg:flex-row items-center lg:items-start gap-10 mt-10">
                        <div className="w-full lg:w-1/2 flex justify-center">
                            {activityImageSrc ? (
                                <div className="w-full max-w-[650px] rounded-2xl overflow-hidden bg-white/0 flex justify-center items-center p-2">
                                    <Image
                                        src={activityImageSrc}
                                        alt={activity.title}
                                        width={650}
                                        height={400}
                                        priority
                                        className="object-contain rounded-2xl"
                                        style={{ background: "transparent" }}
                                    />
                                </div>
                            ) : (
                                <div className="text-gray-500">No image available</div>
                            )}
                        </div>

                        <div className="lg:w-1/2 w-full flex flex-col gap-5">
                            {activity.description ? (
                                <p className="mb-2 max-w-[120ch] whitespace-pre-wrap break-words text-sm leading-relaxed text-gray-900 sm:text-base md:text-lg">
                                    {activity.description}
                                </p>
                            ) : null}
                        </div>
                    </div>

                    {otherImages.length > 0 && (
                        <section className="mt-16!">
                            <div className="mb-8 text-center">
                                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#0040A0]">
                                    Gallery
                                </p>
                                <h3 className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-gray-900">
                                    Moments from the activity
                                </h3>
                            </div>

                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                                {otherImages.map((img, idx) => (
                                    <button
                                        key={img.id ?? `activity-gallery-${idx}`}
                                        type="button"
                                        className="h-40 w-full overflow-hidden rounded-lg"
                                        onClick={() => handleImageClick(idx)}
                                        aria-label={`Open gallery image ${idx + 1}`}
                                    >
                                        <img
                                            src={img.url}
                                            alt={
                                                img.file_name ||
                                                `${activity.title} image ${idx + 1}`
                                            }
                                            className="h-full w-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        </section>
                    )}

                    {relatedActivities.length > 0 && (
                        <div className="mt-20!">
                            <div className="mb-8 text-center">
                                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0040A0]">
                                    More Activities
                                </p>
                                <h2 className="mt-3 text-3xl font-bold text-gray-900">
                                    Explore other initiatives
                                </h2>
                            </div>

                            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                                {relatedActivities.map((item) => {
                                    const relatedImage =
                                        activityOrEventImageUrl(item) || item.imageUrl;
                                    const relatedSlug = createSlug(item.title, item.id);

                                    return (
                                        <a
                                            key={item.id}
                                            href={`/activities/${relatedSlug}`}
                                            className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                                        >
                                            <div className="relative overflow-hidden">
                                                {relatedImage ? (
                                                    <Image
                                                        src={relatedImage}
                                                        alt={item.title}
                                                        width={600}
                                                        height={360}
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
                                                <h3 className="text-xl font-bold text-gray-900">
                                                    {item.title}
                                                </h3>
                                                <p className="line-clamp-4 whitespace-pre-wrap break-words text-base leading-[1.8] text-[#5E6FA6]">
                                                    {item.description ||
                                                        "Explore this initiative to learn more about its impact and purpose."}
                                                </p>
                                                <span className="inline-flex items-center gap-2 font-semibold text-[#D62828]">
                                                    View details
                                                </span>
                                            </div>
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {isOpen && otherImages.length > 0 ? (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
                    onClick={() => setIsOpen(false)}
                    role="dialog"
                    aria-modal="true"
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
                                    (prev) =>
                                        (prev + otherImages.length - 1) %
                                        otherImages.length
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
                                setPhotoIndex(
                                    (prev) => (prev + 1) % otherImages.length
                                )
                            }
                            className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white hover:bg-black/80"
                            aria-label="Next image"
                        >
                            <ChevronRight className="h-6 w-6" />
                        </button>
                    </div>
                </div>
            ) : null}
        </>
    );
}
