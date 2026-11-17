import { Metadata } from "next";
import { getAchievementById, getAllAchievements } from "@/store/api/api";
import { createSlug } from "@/app/lib/uilts";
import { getMainRecordImage } from "@/app/lib/imageHelper";
import achievementDetailData from "../../../data/achievementDetails.json";
import AchievementDetail from "./AchievementDetail";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const matchesSlug = (title: string, id: number | string, slug: string) =>
  String(id) === slug || createSlug(String(title || ""), id) === slug;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    const records = await getAllAchievements();
    const matched = records.find((item: { id?: number | string; title?: string }) =>
      matchesSlug(String(item.title || ""), item.id ?? "", slug)
    );

    if (!matched?.id) {
      return {
        title: "Achievement Not Found | Bharat Bharati Trust",
        description: achievementDetailData.hero.fallbackDescription,
      };
    }

    const detail = await getAchievementById(matched.id);
    const title = String(detail?.title || matched.title || "Achievement");
    const description =
      detail?.description ||
      achievementDetailData.hero.fallbackDescription;
    const image = getMainRecordImage(detail || matched, "");

    return {
      title: `${title} | Bharat Bharati Trust`,
      description: String(description).slice(0, 160),
      alternates: {
        canonical: `/achievements/${slug}`,
      },
      openGraph: {
        title: `${title} | Bharat Bharati Trust`,
        description: String(description).slice(0, 160),
        url: `/achievements/${slug}`,
        images: image ? [image] : [],
      },
    };
  } catch {
    return {
      title: "Achievements | Bharat Bharati Trust",
      description: achievementDetailData.hero.fallbackDescription,
    };
  }
}

export default function AchievementDetailPage() {
  return <AchievementDetail />;
}
