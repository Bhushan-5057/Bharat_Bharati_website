"use client";

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllVideos } from "@/store/redux/slices/videoSlice";
import { RootState, AppDispatch } from "@/store/redux/store";
import { Play } from "lucide-react";
import HeroSection from "@/app/components/HeroSection";

const VideosPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { videos, loading } = useSelector((state: RootState) => state.videos);

  useEffect(() => {
    dispatch(fetchAllVideos());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-cream">
      <HeroSection
        subtitle="BHARAT BHARTI"
        title="Video Gallery"
        description="Watch programmes, conversations, and community moments from Bharat Bharti Trust."
        icon={<Play className="h-5 w-5 text-navy" aria-hidden />}
      />

      <section className="section-shell bg-white">
        <div className="container-trust grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="card-trust overflow-hidden">
                  <div className="h-48 animate-pulse bg-stone-200" />
                  <div className="space-y-2 p-4">
                    <div className="h-4 w-3/4 animate-pulse rounded bg-stone-200" />
                    <div className="h-3 w-1/2 animate-pulse rounded bg-stone-200" />
                  </div>
                </div>
              ))
            : videos.map((video) => {
                const videoIdMatch = video.youtube_url.match(
                  /(?:\?v=|\/embed\/|\.be\/)([a-zA-Z0-9_-]{11})/
                );
                const videoId = videoIdMatch ? videoIdMatch[1] : null;

                return (
                  <article key={video.id} className="card-trust overflow-hidden">
                    {videoId ? (
                      <div className="relative aspect-video w-full">
                        <iframe
                          className="absolute inset-0 h-full w-full"
                          src={`https://www.youtube.com/embed/${videoId}`}
                          title={video.description}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-video items-center justify-center bg-cream-dark text-muted">
                        Video not available
                      </div>
                    )}
                    <div className="p-4">
                      <p className="whitespace-pre-wrap break-words font-medium text-ink">{video.description}</p>
                      <p className="mt-1 text-sm text-muted">By {video.creator.name}</p>
                    </div>
                  </article>
                );
              })}
        </div>
      </section>
    </div>
  );
};

export default VideosPage;
