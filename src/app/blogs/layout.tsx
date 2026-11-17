import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs | Bharat Bharati Trust",
  description:
    "Explore Bharat Bharti blogs on Indian culture, education, service, national integration and community work.",
  keywords: [
    "Bharat Bharti",
    "Indian culture",
    "education",
    "national integration",
    "community service",
  ],
};

export default function BlogsLayout({ children }: { children: React.ReactNode }) {
  return <div className="bg-cream">{children}</div>;
}
