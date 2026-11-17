"use client";

import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/redux/store";
import { fetchDonations } from "@/store/redux/slices/donationSlice";
import Image from "next/image";
import {
  GraduationCap,
  HeartHandshake,
  Landmark,
  ShieldCheck,
  Users,
  Flag,
  BookOpen,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import HeroSection from "@/app/components/HeroSection";
import donationPage from "@/data/donationPage.json";

const DonationPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { donations, loading } = useSelector(
    (state: RootState) => state.donations
  );

  useEffect(() => {
    dispatch(fetchDonations());
  }, [dispatch]);

  const donationDetailsRef = useRef<HTMLElement>(null);

  const scrollToDonationDetails = () => {
    const target = donationDetailsRef.current;
    if (!target) return;

    const header = document.querySelector("header");
    const headerHeight =
      header instanceof HTMLElement ? header.getBoundingClientRect().height : 88;
    const offset = headerHeight + 16;

    const scroller = document.scrollingElement || document.documentElement;
    const nextTop = Math.max(0, target.getBoundingClientRect().top + scroller.scrollTop - offset);

    scroller.scrollTo({ top: nextTop, behavior: "smooth" });
  };

  const iconMap = {
    education: GraduationCap,
    culture: BookOpen,
    community: Users,
    unity: Flag,
  };

  return (
    <div className="min-h-screen bg-cream">
      <HeroSection
        subtitle={donationPage.hero.subtitle}
        title={donationPage.hero.title}
        description={donationPage.hero.description}
        icon={
          <HeartHandshake
            className="h-5 w-5 text-navy"
            aria-hidden
          />
        }
      />
      <section className="section-shell bg-white">
        <div className="container-trust">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-saffron">
              {donationPage.introduction.eyebrow}
            </p>

            <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">
              {donationPage.introduction.title}
            </h2>

            <p className="mt-5 text-base leading-8 text-muted md:text-lg">
              {donationPage.introduction.description}
            </p>

            <div className="mx-auto mt-6 max-w-2xl rounded-2xl bg-cream p-5">
              <p className="font-semibold italic text-green-trust">
                "{donationPage.introduction.highlight}"
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="container-trust">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-saffron">
              OUR FOCUS
            </p>

            <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">
              Where Your Contribution Can Make a Difference
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {donationPage.impactAreas.map((item) => {
              const Icon =
                iconMap[item.icon as keyof typeof iconMap];

              return (
                <div
                  key={item.id}
                  className="card-trust p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cream">
                    <Icon className="h-6 w-6 text-saffron" />
                  </div>

                  <h3 className="text-lg font-bold text-ink">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="donation-details"
        ref={donationDetailsRef}
        tabIndex={-1}
        className="section-shell scroll-mt-28 bg-white outline-none"
      >
        <div className="container-trust">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-saffron">
              {donationPage.donationSection.eyebrow}
            </p>

            <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">
              {donationPage.donationSection.title}
            </h2>

            <p className="mt-4 leading-7 text-muted">
              {donationPage.donationSection.description}
            </p>
          </div>

          {loading ? (
            <div />
          ) : donations.length === 0 ? (
            <p className="text-center text-lg font-medium text-muted">
              No donation information is currently available.
            </p>
          ) : (
            donations.map((donation, index) => {
              const imageSrc = donation.imageUrl;

              return (
                <div
                  key={`${donation.id ?? "donation"}-${index}`}
                  className="card-trust overflow-hidden"
                >
                  <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-2">

                    <div className="rounded-2xl border border-[var(--border)] bg-cream p-5 md:p-7">
                      <div className="mb-5 flex items-center justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-ink">
                            {donationPage.donationSection.qrTitle}
                          </h3>

                          <p className="mt-1 text-sm text-muted">
                            {donationPage.donationSection.qrDescription}
                          </p>
                        </div>

                        <ShieldCheck className="h-6 w-6 text-green-trust" />
                      </div>

                      <div className="mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl bg-white p-4 shadow-sm">
                        {imageSrc ? (
                          <Image
                            src={imageSrc}
                            alt={
                              donation.file_name ||
                              "Bharat Bharti donation QR code"
                            }
                            width={500}
                            height={500}
                            className="h-full w-full object-contain"
                            unoptimized
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-center text-muted">
                            QR code unavailable
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream">
                          <Landmark className="h-5 w-5 text-saffron" />
                        </div>

                        <div>
                          <h3 className="text-xl font-bold text-ink">
                            {donationPage.donationSection.bankTitle}
                          </h3>

                          <p className="text-sm text-muted">
                            {donationPage.donationSection.bankDescription}
                          </p>
                        </div>
                      </div>

                      <div className="grid gap-4">
                        {[
                          ["Account Holder", donation.account_holder_name],
                          ["Account Number", donation.account_number],
                          ["Bank Name", donation.bank_name],
                          ["IFSC Code", donation.ifsc_code],
                          ["UPI ID", donation.upi_id],
                        ].map(([label, value]) => (
                          <div
                            key={label}
                            className="rounded-xl border border-[var(--border)] bg-cream p-4"
                          >
                            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
                              {label}
                            </p>

                            <p className="break-words text-base font-semibold text-ink">
                              {value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      <section className="section-shell">
        <div className="container-trust">

          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="text-sm font-bold tracking-[0.2em] text-saffron">
              {donationPage.howToDonate.eyebrow}
            </p>

            <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">
              {donationPage.howToDonate.title}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {donationPage.howToDonate.steps.map((step, index) => (
              <div
                key={`${step.id}-${step.title}-${index}`}
                className="card-trust relative p-7"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-navy text-lg font-bold text-white">
                  {step.id}
                </div>

                <h3 className="text-xl font-bold text-ink">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell bg-white">
        <div className="container-trust">
          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-saffron">
                {donationPage.trust.eyebrow}
              </p>

              <h2 className="mt-3 text-3xl font-bold text-ink md:text-4xl">
                {donationPage.trust.title}
              </h2>

              <p className="mt-5 leading-8 text-muted">
                {donationPage.trust.description}
              </p>
            </div>

            <div className="grid gap-4">
              {donationPage.trust.points.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 rounded-xl bg-cream p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-trust" />

                  <p className="font-medium text-ink">
                    {point}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="container-trust">
          <div className="rounded-3xl bg-navy px-6 py-12 text-center md:px-12 md:py-16">

            <HeartHandshake className="mx-auto h-10 w-10 text-saffron" />

            <h2 className="mt-5 text-3xl font-bold text-white! md:text-4xl">
              {donationPage.finalCta.title}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/75">
              {donationPage.finalCta.description}
            </p>

            <button
              type="button"
              onClick={scrollToDonationDetails}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-saffron px-6 py-3 font-bold text-navy transition hover:opacity-90"
              aria-label="Scroll to donation details"
            >
              {donationPage.finalCta.buttonText}
              <ArrowRight className="h-4 w-4" />
            </button>

          </div>
        </div>
      </section>

    </div>
  );
};

export default DonationPage;
