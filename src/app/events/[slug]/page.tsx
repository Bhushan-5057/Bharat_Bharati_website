import { Metadata } from "next";
import { getAllEvents, getEventById } from "@/store/api/api";
import { createSlug, getImageSource } from "@/app/lib/uilts";
import { activityOrEventImageUrl } from "@/app/lib/imageHelper";
import eventsPageData from "../../../data/events.json";
import EventDetails from "./EventDetails";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const matchesSlug = (title: string, id: number | string, slug: string) =>
  String(id) === slug || createSlug(String(title || ""), id) === slug;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    const records = await getAllEvents();
    const matched = records.find((item: { id?: number | string; title?: string }) =>
      matchesSlug(String(item.title || ""), item.id ?? "", slug)
    );

    if (!matched?.id) {
      return {
        title: "Event Not Found | Bharat Bharati Trust",
        description: eventsPageData.hero.description,
      };
    }

    const detail = await getEventById(matched.id);
    const title = String(detail?.title || matched.title || "Event");
    const description =
      detail?.description || eventsPageData.hero.description;
    const image =
      activityOrEventImageUrl(detail || matched) || getImageSource(detail || matched);

    return {
      title: `${title} | Bharat Bharati Trust`,
      description: String(description).slice(0, 160),
      alternates: {
        canonical: `/events/${slug}`,
      },
      openGraph: {
        title: `${title} | Bharat Bharati Trust`,
        description: String(description).slice(0, 160),
        url: `/events/${slug}`,
        images: image ? [image] : [],
      },
    };
  } catch {
    return {
      title: "Events | Bharat Bharati Trust",
      description: eventsPageData.hero.description,
    };
  }
}

export default function EventDetailsPage() {
  return <EventDetails />;
}
