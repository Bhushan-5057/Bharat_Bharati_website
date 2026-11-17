"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Mail, MapPin, Phone, Star, User, X } from "lucide-react";
import HeroSection from "@/app/components/HeroSection";
import { createSlug, normalizeCityList } from "@/app/lib/uilts";
import { AppDispatch, RootState } from "@/store/redux/store";
import { fetchCities } from "@/store/redux/slices/citySlice";
import { fetchCityById } from "@/store/redux/slices/cityDetailSlice";
import { fetchEvents } from "@/store/redux/slices/eventSlice";
import { fetchAllActivities } from "@/store/redux/slices/activitySlice";
import citiesData from "@/data/cities.json";
import { activityOrEventImageUrl, getCityGalleryImages, getCityMainImage } from "@/app/lib/imageHelper";
import LeadershipTeam from "@/app/components/LeadershipTeam/LeadershipTeam";

const asDisplayText = (value: unknown) => {
  if (value == null || typeof value === "boolean") return "";
  const text = String(value).trim();
  if (!text || text.toLowerCase() === "null" || text.toLowerCase() === "undefined") {
    return "";
  }
  return text;
};

const sameText = (left?: string, right?: string) =>
  String(left || "").trim().toLowerCase() === String(right || "").trim().toLowerCase();

const belongsToCity = (item: { state?: string; venue?: string }, city: any) => {
  const cityName = city?.title || city?.name || "";
  if (!sameText(item?.venue, cityName)) return false;
  if (item?.state && city?.state) return sameText(item.state, city.state);
  return true;
};

const ProgrammeCards = ({
  items,
  kind,
}: {
  items: any[];
  kind: "Event" | "Activity";
}) => {
  if (items.length === 0) {
    return (
      <p className="text-center text-[#5E6FA6]">
        No {kind === "Event" ? "events" : "activities"} are listed for this city yet.
      </p>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {items.map((item, index) => {
        const imageSrc = activityOrEventImageUrl(item) || item.imageUrl;
        const slug = createSlug(item.title, item.id);
        const href = kind === "Event" ? `/events/${slug}` : `/activities/${slug}`;
        const start = item.event_date || item.date;
        const end = item.end_date;
        const when = end && start && end !== start ? `${start} - ${end}` : start || end;
        const time = [item.start_time, item.end_time].filter(Boolean).join(" - ");

        return (
          <Link key={item.id || slug} href={href} className="card-trust group overflow-hidden">
            <div className="relative overflow-hidden">
              {imageSrc ? (
                <Image
                  src={imageSrc}
                  alt={item.title}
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
                  {kind}
                </span>
              </div>
            </div>
            <div className="space-y-4 p-5">
              <h4 className="text-xl font-bold text-ink">{item.title}</h4>
              {(when || time || item.venue) && (
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-muted">
                  {when && <span>Date: {when}</span>}
                  {time && <span>Time: {time}</span>}
                  {item.venue && <span>Venue: {item.venue}</span>}
                </div>
              )}
              <p className="line-clamp-4 whitespace-pre-wrap break-words text-base leading-[1.8] text-muted">
                {item.description || "Open this page to see the full details."}
              </p>
              <span className="inline-flex items-center gap-2 font-semibold text-crimson">
                View details
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

const getCityContacts = (record: any) => {
  if (!Array.isArray(record?.contacts)) return [];

  return record.contacts.flatMap((contact: any, index: number) => {
    const person_name = asDisplayText(contact?.person_name);
    if (!person_name) return [];

    return [
      {
        id: contact?.id ?? `contact-${index}`,
        person_name,
        designation: asDisplayText(contact?.designation),
        contact_number: asDisplayText(contact?.contact_number),
        email: asDisplayText(contact?.email),
      },
    ];
  });
};

export default function CityDetailPage() {
  const params = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const { cities } = useSelector((state: RootState) => state.cities);
  const { cityDetail } = useSelector((state: RootState) => state.cityDetail);
  const { events = [] } = useSelector((state: RootState) => state.events);
  const { activities = [] } = useSelector((state: RootState) => state.activities);

  useEffect(() => {
    dispatch(fetchCities());
    dispatch(fetchEvents());
    dispatch(fetchAllActivities());
  }, [dispatch]);

  const slug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;
  const cityList = normalizeCityList(cities.length ? cities : citiesData.cities);

  const city =
    cityList.find(
      (item: any) =>
        item.slug === slug ||
        createSlug(item.title || item.name || String(item.id), item.id) === slug ||
        String(item.id) === String(slug)
    ) ?? null;
  const gallery = city ? getCityGalleryImages(city) : [];
  const contacts =
    city && cityDetail && String(cityDetail.id) === String(city.id)
      ? getCityContacts(cityDetail)
      : [];

  useEffect(() => {
    if (!cities.length || city?.id == null || city.id === "") return;
    dispatch(fetchCityById(city.id));
  }, [cities.length, city?.id, dispatch]);

  const openGallery = (index: number) => {
    setPhotoIndex(index);
    setIsGalleryOpen(true);
  };

  const closeGallery = () => {
    setIsGalleryOpen(false);
  };

  const showPreviousImage = () => {
    setPhotoIndex((current) => (current - 1 + gallery.length) % gallery.length);
  };

  const showNextImage = () => {
    setPhotoIndex((current) => (current + 1) % gallery.length);
  };

  useEffect(() => {
    if (!isGalleryOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowLeft" && gallery.length > 1) showPreviousImage();
      if (event.key === "ArrowRight" && gallery.length > 1) showNextImage();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isGalleryOpen, gallery.length]);

  if (!city) {
    return (
      <div className="min-h-screen bg-white px-4 py-20 text-center">
        <p className="text-xl font-semibold text-gray-700">City not found.</p>
        <Link href="/cities" className="mt-4 inline-flex items-center gap-2 text-[#D62828]">
          <ArrowLeft className="h-4 w-4" />
          Back to Our Presence
        </Link>
      </div>
    );
  }

  const relatedCities = cityList.filter(
    (item: any) =>
      item.slug !== city.slug &&
      createSlug(item.title || item.name || String(item.id), item.id) !== city.slug
  );

  const imageSrc = getCityMainImage(city);
  const storyContent =
    city.story ?? city.description ?? "";
  const highlights = Array.isArray(city.highlights) ? city.highlights : [];
  const stats = Array.isArray(city.stats) ? city.stats : [];

  return (
    <div className="min-h-screen bg-white text-gray-800" style={{ fontFamily: "var(--font-outfit)" }}>
      <HeroSection
        subtitle={city.state || city.subtitle || "City chapter"}
        title={city.title || "City"}
        description=""
        icon={<MapPin className="h-6 w-6 text-[#0040A0]" aria-hidden />}
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:px-8 lg:px-10">
        <div className="grid gap-8 lg:gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          {/* Image Section */}
          <div className="flex flex-col gap-8">
            <div className="relative overflow-hidden rounded-2xl md:rounded-3xl border border-gray-200 bg-gray-50 shadow-md hover:shadow-lg transition-shadow">
              <Image
                src={imageSrc}
                alt={city.title || "City"}
                width={1200}
                height={800}
                className="h-64 sm:h-80 md:h-96 lg:h-full w-full object-cover"
                priority
              />
            </div>
          </div>

          {/* Content Section */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-[#D62828] shrink-0">
                <Star className="h-5 w-5" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">About {city.title}</h2>
            </div>

            <div className="text-sm sm:text-base leading-relaxed text-[#5E6FA6]">
              {Array.isArray(storyContent) ? (
                <div className="space-y-4">
                  {storyContent.map((paragraph: string, index: number) => (
                    <p
                      key={`${city.slug}-${index}`}
                      className="whitespace-pre-wrap break-words text-justify"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ) : (
                <p className="whitespace-pre-wrap break-words text-justify">
                  {storyContent}
                </p>
              )}
            </div>

            {stats.length > 0 && (
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {stats.map((stat: any) => (
                  <div
                    key={`${city.slug}-${stat.label}`}
                    className="rounded-2xl border border-orange-100 bg-linear-to-br from-[#fffaf5] to-orange-50 p-4 text-center hover:shadow-md transition-shadow"
                  >
                    <div className="text-xl sm:text-2xl font-bold text-[#D62828]">
                      {stat.value || stat.amount || "-"}
                    </div>
                    <p className="mt-2 text-xs sm:text-sm font-medium text-[#5E6FA6]">
                      {stat.label || stat.title || "Metric"}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {highlights.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:px-8 lg:px-10 md:py-16">
          <div className="mb-8 sm:mb-10 text-center">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#0040A0]">
              Key Highlights
            </p>
            <h3 className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-gray-900">
              What defines this city chapter
            </h3>
          </div>

          <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((highlight: string, index: number) => (
              <div
                key={`${city.slug}-highlight-${index}`}
                className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-orange-200 transition-all"
              >
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf6ff] text-[#0040A0] shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <p className="text-base sm:text-lg font-semibold text-gray-900 leading-snug">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {gallery.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:px-8 lg:px-10 md:py-16">
          <div className="mb-8 sm:mb-10 text-center">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#0040A0]">
              Gallery
            </p>
            <h3 className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-gray-900">
              Moments from {city.title}
            </h3>
          </div>

          <div className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((image: any, index: number) => {
              const galleryImage = image.url;

              return galleryImage ? (
                <div
                  key={image.id}
                  className="group overflow-hidden rounded-2xl md:rounded-3xl border border-gray-200 bg-white shadow-sm hover:shadow-lg transition-all"
                >
                  <button
                    type="button"
                    onClick={() => openGallery(index)}
                    className="relative block h-48 sm:h-64 md:h-72 w-full overflow-hidden text-left"
                    aria-label={`Open ${city.title} gallery image ${index + 1}`}
                  >
                    <Image
                      src={galleryImage}
                      alt={`${city.title} gallery ${index + 1}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </button>
                </div>
              ) : null;
            })}
          </div>
        </section>
      )}

      {contacts.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:px-8 lg:px-10 md:py-16">
          <div className="mb-8 sm:mb-10 text-center">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#0040A0]">
              Contact persons
            </p>
            <h3 className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-gray-900">
              People to reach in {city.title}
            </h3>
          </div>

          <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {contacts.map((contact: any) => {
              const telHref = contact.contact_number.replace(/[^\d+]/g, "");

              return (
                <article
                  key={contact.id}
                  className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-orange-200 transition-all"
                >
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf6ff] text-[#0040A0] shrink-0">
                    <User className="h-5 w-5" />
                  </div>
                  <h4 className="text-base sm:text-lg font-semibold text-gray-900 leading-snug">
                    {contact.person_name}
                  </h4>
                  {contact.designation ? (
                    <p className="mt-1 text-sm text-[#5E6FA6]">{contact.designation}</p>
                  ) : null}
                  {contact.contact_number ? (
                    <a
                      href={`tel:${telHref || contact.contact_number}`}
                      className="mt-3 flex items-center gap-2 text-sm font-medium text-[#D62828] hover:underline break-all"
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      {contact.contact_number}
                    </a>
                  ) : null}
                  {contact.email ? (
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-2 flex items-center gap-2 text-sm font-medium text-[#0040A0] hover:underline break-all"
                    >
                      <Mail className="h-4 w-4 shrink-0" />
                      {contact.email}
                    </a>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {isGalleryOpen && gallery[photoIndex]?.url && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          onClick={closeGallery}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative flex h-full w-full items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={gallery[photoIndex].url}
              alt={`${city.title} gallery image ${photoIndex + 1}`}
              width={1200}
              height={800}
              className="max-h-[85vh] w-auto max-w-[92vw] rounded-2xl object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={closeGallery}
              className="absolute right-4 top-4 rounded-full bg-black/60 p-3 text-white transition hover:bg-black/80"
              aria-label="Close gallery"
            >
              <X className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPreviousImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white transition hover:bg-black/80"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5 sm:h-7 sm:w-7" />
                </button>

                <button
                  type="button"
                  onClick={showNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white transition hover:bg-black/80"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5 sm:h-7 sm:w-7" />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:px-8 lg:px-10 md:py-16">
        <div className="mb-8 sm:mb-10 text-center">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#0040A0]">
            Events
          </p>
          <h3 className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-gray-900">
            Events in {city.title}
          </h3>
        </div>
        <ProgrammeCards
          kind="Event"
          items={(Array.isArray(events) ? events : []).filter((item: any) => belongsToCity(item, city))}
        />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:px-8 lg:px-10 md:py-16">
        <div className="mb-8 sm:mb-10 text-center">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#0040A0]">
            Activities
          </p>
          <h3 className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-gray-900">
            Activities in {city.title}
          </h3>
        </div>
        <ProgrammeCards
          kind="Activity"
          items={(Array.isArray(activities) ? activities : []).filter((item: any) => belongsToCity(item, city))}
        />
      </section>

      <section className="bg-linear-to-b from-[#fffaf5] to-white px-4 py-12 sm:px-6 md:px-8 lg:px-10 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 sm:mb-10 text-center">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#0040A0]">
              Explore More
            </p>
            <h3 className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-gray-900">
              Other City Chapters
            </h3>
          </div>

          <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCities.slice(0, 6).map((item: any) => {
              const itemSlug =
                item.slug || createSlug(item.title || item.name || String(item.id), item.id);
              return (
                <Link
                  key={itemSlug}
                  href={`/cities/${itemSlug}`}
                  className="group flex items-center justify-between rounded-2xl border border-orange-100 bg-white p-4 sm:p-5 shadow-sm hover:shadow-lg hover:border-orange-300 transition-all hover:-translate-y-0.5"
                >
                  <div>
                    <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#0040A0] font-semibold">
                      City
                    </p>
                    <h4 className="mt-1 sm:mt-2 text-lg sm:text-xl font-bold text-gray-900">
                      {item.title || "City"}
                    </h4>
                  </div>
                  <ArrowRight className="h-5 w-5 text-[#D62828] transition group-hover:translate-x-1 shrink-0 ml-2" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <LeadershipTeam />
    </div>
  );
}
