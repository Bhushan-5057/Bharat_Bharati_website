import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Achievements | Bharat Bharati Trust",
  description:
    "Explore Bharat Bharti's achievements in community support, donations, cultural programmes and public service across India.",
  alternates: {
    canonical: "/achievements",
  },
  openGraph: {
    title: "Achievements | Bharat Bharati Trust",
    description:
      "Explore Bharat Bharti's achievements in community support, donations, cultural programmes and public service across India.",
    url: "/achievements",
    type: "website",
  },
};

export default function AchievementsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
