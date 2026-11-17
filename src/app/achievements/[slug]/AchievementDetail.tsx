"use client";

import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "next/navigation";
import Link from "next/link";
import { AppDispatch, RootState } from "@/store/redux/store";
import {
  fetchAchievementById,
  fetchAchievements,
} from "@/store/redux/slices/achievementSlice";
import { createSlug } from "@/app/lib/uilts";
import {
  getGalleryRecordImages,
  getMainRecordImage,
} from "@/app/lib/imageHelper";
import AchievementHero from "../../components/AchievementHero";
import { Award, X, ChevronLeft, ChevronRight } from "lucide-react";
import achievementDetailData from "../../../data/achievementDetails.json";
import LeadershipTeam from "@/app/components/LeadershipTeam/LeadershipTeam";

type GalleryImage = {
  id?: string | number;
  url: string;
  file_name?: string;
};

const matchesAchievementSlug = (title: string, id: number | string, slug: string) =>
  String(id) === slug || createSlug(title, id) === slug;

export default function AchievementDetail() {
  const dispatch = useDispatch<AppDispatch>();
  const params = useParams();
  const slugValue = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;

  const { selectedAchievement, achievements, loading, error } = useSelector(
    (state: RootState) => state.achievements
  );

  const matchedAchievement = slugValue
    ? achievements.find((achievement) =>
        matchesAchievementSlug(achievement.title, achievement.id, slugValue)
      )
    : undefined;

  const [loaded, setLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchAchievements());
  }, [dispatch]);

  useEffect(() => {
    if (!slugValue || !achievements.length) return;

    const matched = achievements.find((achievement) =>
      matchesAchievementSlug(achievement.title, achievement.id, slugValue)
    );

    if (matched) {
      dispatch(fetchAchievementById(matched.id));
    }
  }, [dispatch, achievements, slugValue]);

  const achievement =
    selectedAchievement &&
    matchedAchievement &&
    String(selectedAchievement.id) === String(matchedAchievement.id)
      ? selectedAchievement
      : matchedAchievement;

  const mainImage = getMainRecordImage(achievement, "");
  const galleryImages = useMemo(
    () =>
      (getGalleryRecordImages(achievement) as GalleryImage[]).filter(
        (image) => Boolean(image.url) && image.url !== mainImage
      ),
    [achievement, mainImage]
  );

  const otherAchievements = useMemo(
    () =>
      achievements.filter(
        (item) => String(item.id) !== String(achievement?.id)
      ),
    [achievements, achievement?.id]
  );

  const title = achievement?.title || "";
  const match = title.match(/^(.*?)\s*\((.*)\)$/);
  const mainTitle = match ? match[1] : title;
  const subTitle = match ? match[2] : "";

  useEffect(() => {
    setLoaded(false);
    setImgError(false);
    setIsOpen(false);
    setPhotoIndex(0);
  }, [slugValue]);

  const handleImageClick = (index: number) => {
    setPhotoIndex(index);
    setIsOpen(true);
  };

  const handleNext = () => {
    if (!galleryImages.length) return;
    setPhotoIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const handlePrev = () => {
    if (!galleryImages.length) return;
    setPhotoIndex((prev) => (prev + galleryImages.length - 1) % galleryImages.length);
  };

  const highlightBrandName = (text: string) =>
    text.split("BHARAT BHARATI").map((part: string, idx: number, arr: string[]) => (
      <span key={`brand-${idx}`}>
        {part}
        {idx < arr.length - 1 ? (
          <strong className="text-[#004080]">BHARAT BHARATI</strong>
        ) : null}
      </span>
    ));

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      } else if (event.key === "ArrowRight") {
        handleNext();
      } else if (event.key === "ArrowLeft") {
        handlePrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, galleryImages.length]);

  if (!loading && (error || (achievements.length > 0 && !matchedAchievement))) {
    return (
      <div className="min-h-screen bg-white px-4 py-16 text-center text-gray-700">
        <div className="mx-auto max-w-2xl rounded-2xl border border-orange-100 bg-[#fffaf5] p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0040A0]">
            Achievement unavailable
          </p>
          <h1 className="mt-4 text-3xl font-bold text-[#D62828]">
            No achievement found
          </h1>
          <p className="mt-4 text-base leading-[1.8] text-[#5E6FA6]">
            {error ||
              "The requested achievement could not be loaded right now. Please return to the achievements list and try again."}
          </p>
          <a
            href="/achievements"
            className="mt-6 inline-flex items-center rounded-full bg-[#D62828] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b71f1f]"
          >
            Back to achievements
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-800" style={{ fontFamily: "var(--font-outfit)" }}>
      <AchievementHero
        subtitle={achievementDetailData.hero.subtitle}
        title={mainTitle || achievementDetailData.hero.fallbackTitle}
        description={
          achievement?.address ||
          achievementDetailData.hero.fallbackDescription
        }
      />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#0040A0]">
            {achievementDetailData.introduction.eyebrow}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#D62828] sm:text-3xl">
            {achievementDetailData.introduction.title}
          </h2>

          <div
            className="mx-auto mt-4 h-1 w-24 rounded-full"
            style={{
              background:
                "linear-gradient(to right, #FF9933, #FFFFFF, #138808)",
            }}
          />
        </div>

        <div className="mx-auto max-w-4xl space-y-5">
          {achievementDetailData.introduction.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-base leading-[1.9] text-[#5E6FA6] sm:text-lg">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:grid md:grid-cols-2 md:gap-10 md:items-start">
        <div className="flex justify-center">
          {loading ? (
            <div className="h-[500px] w-full max-w-[1036px] animate-pulse rounded-lg bg-gray-200" />
          ) : !mainImage ? (
            <div className="flex h-48 w-64 items-center justify-center bg-gray-200">No Image</div>
          ) : (
            <>
              {!loaded && !imgError && (
                <div className="h-[500px] w-full max-w-[1036px] animate-pulse rounded-lg bg-gray-200" />
              )}

              {imgError && (
                <div className="flex h-[500px] w-full max-w-[1036px] items-center justify-center bg-red-100 text-red-500">
                  Failed to load image
                </div>
              )}

              {!imgError && (
                <img
                  src={mainImage}
                  alt={mainTitle}
                  className={`max-h-[500px] w-full max-w-[1036px] rounded-lg object-contain ${loaded ? "block" : "hidden"}`}
                  onLoad={() => setLoaded(true)}
                  onError={() => setImgError(true)}
                />
              )}
            </>
          )}
        </div>

        <div>
          {loading ? (
            <div className="space-y-3">
              <div className="h-3 w-full animate-pulse rounded bg-gray-200" />
              <div className="h-3 w-5/6 animate-pulse rounded bg-gray-200" />
              <div className="h-3 w-4/6 animate-pulse rounded bg-gray-200" />
            </div>
          ) : (
            <p className="whitespace-pre-wrap break-words text-justify text-[15px] font-semibold leading-[1.8] text-[#5E6FA6]">
              {highlightBrandName(achievement?.description || "")}
            </p>
          )}
        </div>
      </section>

      {(subTitle || achievement?.address) && (
        <div className="mx-auto max-w-6xl px-4 pb-2 text-center">
          {subTitle && (
            <>
              <div className="flex items-center justify-center text-gray-400">
                <span className="tracking-widest opacity-60">:::::</span>
                <Award className="mx-3 h-5 w-5 text-gray-600" aria-hidden />
                <span className="tracking-widest opacity-60">:::::</span>
              </div>
              <h2 className="mt-1 text-2xl font-semibold text-gray-700">({subTitle})</h2>
            </>
          )}
          {achievement?.address && (
            <p className="mt-2 text-center text-sm italic text-gray-600">
              {achievement.address}
            </p>
          )}
        </div>
      )}

      {galleryImages.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {galleryImages.map((img, idx) => (
              <button
                key={img.id ?? idx}
                type="button"
                className="h-40 w-full cursor-pointer overflow-hidden rounded-lg"
                onClick={() => handleImageClick(idx)}
                aria-label={`Open gallery image ${idx + 1}`}
              >
                <img
                  src={img.url}
                  alt={img.file_name || `${mainTitle} image ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </section>
      )}

      {isOpen && galleryImages.length > 0 ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onClick={() => setIsOpen(false)}
        >
          <div className="relative max-h-full max-w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={galleryImages[photoIndex].url}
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
            {galleryImages.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white hover:bg-black/80"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white hover:bg-black/80"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}

      {(loading || otherAchievements.length > 0) && (
        <section className="bg-[#fffaf5] px-4 py-14 sm:px-6 md:px-10 lg:px-16 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-[#0040A0]">
                {achievementDetailData.otherRecords.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#D62828] sm:text-3xl md:text-4xl">
                {achievementDetailData.otherRecords.title}
              </h2>
              <div
                className="mx-auto mt-4 h-1 w-24 rounded-full"
                style={{
                  background:
                    "linear-gradient(to right, #FF9933, #FFFFFF, #138808)",
                }}
              />
              <p className="mx-auto mt-5 max-w-3xl text-base leading-[1.8] text-[#5E6FA6] sm:text-lg">
                {achievementDetailData.otherRecords.description}
              </p>
            </div>

            {loading ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="h-40 animate-pulse rounded-xl bg-orange-100" />
                ))}
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {otherAchievements.map((item) => {
                  const itemImage = getMainRecordImage(item, "");
                  return (
                    <Link
                      key={item.id}
                      href={`/achievements/${createSlug(item.title, item.id)}`}
                      className="group overflow-hidden rounded-xl border border-orange-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-md"
                    >
                      <div className="flex items-start gap-3 p-4">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                          <Award className="h-4 w-4" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold leading-5 text-gray-800 transition-colors group-hover:text-[#D62828]">
                            {item.title}
                          </h4>
                          {item.address && (
                            <p className="mt-1 text-xs leading-5 text-gray-500">
                              {item.address}
                            </p>
                          )}
                          <span className="mt-1 inline-block text-xs font-medium text-[#0040A0]">
                            View Achievement →
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      <section className="bg-[#f8fafc] px-4 py-14 sm:px-6 md:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#0040A0]">
              {achievementDetailData.focusAreas.eyebrow}
            </p>

            <h2 className="mt-2 text-2xl font-bold text-[#D62828] sm:text-3xl md:text-4xl">
              {achievementDetailData.focusAreas.title}
            </h2>

            <div
              className="mx-auto mt-4 h-1 w-24 rounded-full"
              style={{
                background:
                  "linear-gradient(to right, #FF9933, #FFFFFF, #138808)",
              }}
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {achievementDetailData.focusAreas.items.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-xl font-bold text-[#D62828]">
                  {index + 1}
                </div>

                <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>

                <p className="mt-3 text-sm leading-[1.8] text-[#5E6FA6]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <LeadershipTeam />
    </div>
  );
}
