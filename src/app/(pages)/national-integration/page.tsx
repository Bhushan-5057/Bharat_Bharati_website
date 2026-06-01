"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/redux/store";
import { CircleStop } from "lucide-react";
import { fetchIntegrations, Integration } from "@/store/redux/slices/eventSlice";

const Skeleton = () => (
  <div className="animate-pulse w-full mt-10 space-y-5">
    <div className="h-6 bg-gray-300 rounded w-3/4 mx-auto"></div>
    <div className="h-10 bg-gray-300 rounded w-2/3 mx-auto"></div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div key={idx} className="border border-gray-200 rounded-2xl p-4 space-y-4">
          <div className="h-56 bg-gray-300 rounded-xl w-full"></div>
          <div className="h-6 bg-gray-300 rounded w-2/3"></div>
          <div className="h-4 bg-gray-300 rounded w-full"></div>
          <div className="h-4 bg-gray-300 rounded w-5/6"></div>
        </div>
      ))}
    </div>
  </div>
);

const NationalIntegration = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { integrations, loading, error } = useSelector(
    (state: RootState) => state.integrations
  );
  const integrationList = Array.isArray(integrations) ? integrations : [];

  useEffect(() => {
    dispatch(fetchIntegrations());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white px-4 sm:px-6 md:px-12 lg:px-20 xl:px-32 py-6 flex justify-center">
        <div className="w-full max-w-7xl">
          <Skeleton />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white px-4 sm:px-6 md:px-12 lg:px-20 xl:px-32 py-6 flex justify-center items-center">
        <div className="w-full max-w-3xl rounded-xl border border-red-200 bg-red-50 p-5 text-center text-red-700">
          {error}
        </div>
      </div>
    );
  }

  const otherIntegrations = integrationList.slice(1);

  return (
    <div
      className="min-h-screen bg-white px-4 sm:px-6 md:px-12 lg:px-20 xl:px-32 py-6 flex justify-center"
      style={{ fontFamily: "var(--font-jost)" }}
    >
      <div className="w-full max-w-7xl">
        <h1 className="text-black text-center mt-2 text-base sm:text-lg md:text-xl font-semibold opacity-70">
          We Respect Nation Integration
          <div className="w-26 h-1 mt-2 mb-4 rounded-full bg-gradient-to-r from-[#FF9933] via-white to-[#138808] mx-auto"></div>
        </h1>

        <h2 className="text-black text-center font-bold mt-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
          International Integration
        </h2>

        <div className="w-full flex flex-col lg:flex-row items-center lg:items-start gap-10 mt-10">
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src="/assets/images/integration.jpg"
              alt="International Integration"
              className="w-full max-w-[650px] rounded-2xl object-cover"
            />
          </div>

          <div className="lg:w-1/2 w-full flex flex-col gap-5">
            <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-loose max-w-[120ch] mb-4">
              National integration is{" "}
              <span className="font-bold text-gray-800">
                the awareness of a common identity among citizens of the country,
              </span>{" "}
              this means that although we belong to different religions and speak
              different languages, we recognise the fact that we are all one.
              National Integration arises through the behaviour and determination
              of citizens.
            </p>

            <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-loose max-w-[120ch] mb-4">
              National Integration arises through the behaviour and determination
              of citizens. It is the duty of every person as a citizen to oppose
              the forces and ideas that weaken national unity and integration.
              National Integration makes the sense of the essential oneness of the
              nation. It is the sense of identity and solidarity among all citizens
              of the nation.
            </p>

            <div className="mt-5">
              <h3 className="text-lg font-bold text-gray-800 mb-3">
                Celebrate National Integrations :
              </h3>
              <div className="flex flex-col gap-3">
                {otherIntegrations.map((integration: Integration) => (
                  <Link
                    key={integration.id}
                    href={`/national-integration/${integration.id}`}
                    className="flex items-center gap-3 text-orange-500 hover:text-blue-600 text-base sm:text-lg font-semibold transition duration-300"
                  >
                    <span className="p-2 rounded-full hover:bg-blue-100 transition duration-300">
                      <CircleStop
                        size={20}
                        className="hover:text-blue-600"
                      />
                    </span>
                    {integration.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default NationalIntegration;
