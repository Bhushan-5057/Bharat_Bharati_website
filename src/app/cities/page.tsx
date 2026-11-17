"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import HeroSection from "@/app/components/HeroSection";
import SectionHeading from "@/app/ui/SectionHeading";
import { createSlug, normalizeCityList } from "@/app/lib/uilts";
import { AppDispatch, RootState } from "@/store/redux/store";
import { fetchCities } from "@/store/redux/slices/citySlice";
import citiesData from "@/data/cities.json";
import { getCityMainImage } from "@/app/lib/imageHelper";
import LeadershipTeam from "../components/LeadershipTeam/LeadershipTeam";

// Utility function to truncate text
const truncateText = (text: string, maxLength: number = 120) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + "...";
};

export default function CitiesPage() {
  const dispatch = useDispatch<AppDispatch>();
  const searchParams = useSearchParams();
  const stateSlug = searchParams.get("state");
  const { cities, loading } = useSelector((state: RootState) => state.cities);

  useEffect(() => {
    dispatch(fetchCities());
  }, [dispatch]);

  const cityList = normalizeCityList(cities.length ? cities : citiesData.cities);
  const hero = citiesData.hero;
  const stateGroups = cityList.reduce((groups: { name: string; cities: any[] }[], city: any) => {
    const name = String(city.state || "Other").trim() || "Other";
    const group = groups.find((item) => item.name === name);
    if (group) group.cities.push(city);
    else groups.push({ name, cities: [city] });
    return groups;
  }, []).sort((left: { name: string }, right: { name: string }) => {
    if (left.name === "Other") return 1;
    if (right.name === "Other") return -1;
    return left.name.localeCompare(right.name);
  });
  const selectedState = stateGroups.find((group: { name: string }) => createSlug(group.name) === stateSlug);
  const visibleCities = selectedState ? selectedState.cities : cityList;

  return (
    <div className="min-h-screen bg-cream text-ink">
      <HeroSection
        subtitle={hero.subtitle}
        title={hero.title}
        description={hero.description}
        icon={<MapPin className="h-6 w-6 text-navy" aria-hidden />}
      />

      <section className="section-shell bg-white">
        <div className="container-trust">
        <SectionHeading
          eyebrow={selectedState ? selectedState.name : "Our Presence"}
          title={selectedState ? `Cities in ${selectedState.name}` : "Choose a State"}
        />

        {selectedState ? (
          <Link href="/cities" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-crimson">
            <ArrowLeft className="h-4 w-4" />
            All states
          </Link>
        ) : null}

        {!selectedState && stateGroups.length > 0 ? (
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-2 xl:grid-cols-3">
            {stateGroups.map((group: { name: string; cities: any[] }) => (
              <Link
                key={group.name}
                href={`/cities?state=${createSlug(group.name)}`}
                className="card-trust group flex items-center justify-between gap-4 p-6"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-crimson">State</p>
                  <h3 className="mt-2 text-2xl font-bold text-ink">{group.name}</h3>
                  <p className="mt-2 text-sm text-muted">
                    {group.cities.length} {group.cities.length === 1 ? "city" : "cities"}
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-crimson transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        ) : null}

        {selectedState ? (loading && visibleCities.length === 0 ? (
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-3xl border border-gray-200 bg-gray-100 overflow-hidden"
              >
                <div className="h-48 sm:h-64 rounded-t-3xl bg-gray-200" />
                <div className="p-5 sm:p-6 space-y-3">
                  <div className="h-6 w-3/4 rounded bg-gray-200" />
                  <div className="h-4 w-full rounded bg-gray-200" />
                  <div className="flex gap-2">
                    <div className="h-6 w-16 rounded-full bg-gray-200" />
                    <div className="h-6 w-16 rounded-full bg-gray-200" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : visibleCities.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:gap-8 lg:grid-cols-2 xl:grid-cols-3">
            {visibleCities.map((city: any) => {
              const citySlug = city.slug || createSlug(city.title || city.name || String(city.id), city.id);
              const highlights = Array.isArray(city.highlights) ? city.highlights : [];
              const imageSrc = getCityMainImage(city);

              return (
                <Link
                  key={citySlug}
                  href={`/cities/${citySlug}`}
                  className="card-trust group overflow-hidden"
                >
                  <div className="relative h-64 w-full overflow-hidden">
                    <Image
                      src={imageSrc}
                      alt={city.title || "City"}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 via-black/20 to-transparent p-5 text-white">
                      <p className="text-xs uppercase tracking-[0.2em] text-orange-200">
                        {city.subtitle || "City chapter"}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-2xl font-bold text-ink">{city.title || "City"}</h3>
                      <ArrowRight className="h-5 w-5 text-crimson transition group-hover:translate-x-1" />
                    </div>

                    <p className="text-sm leading-[1.7] text-muted line-clamp-2">
                      {truncateText(city.description || "Explore this city chapter and its community initiatives.", 120)}
                    </p>

                    {highlights.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {highlights.slice(0, 3).map((highlight: string, index: number) => (
                          <span
                            key={`${citySlug}-${highlight}-${index}`}
                            className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-crimson"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="card-trust p-6 text-center text-muted">
            No city records are available right now. Please check back soon.
          </div>
        )) : stateGroups.length === 0 ? (
          <div className="card-trust p-6 text-center text-muted">
            No city records are available right now. Please check back soon.
          </div>
        ) : null}
        </div>
      </section>
      <LeadershipTeam/>
    </div>
  );
}
