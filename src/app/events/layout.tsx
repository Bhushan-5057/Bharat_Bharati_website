import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events | Bharat Bharati Trust",
  description:
    "Discover Bharat Bharti events including Republic Day, Independence Day, Raksha Bandhan, cultural programmes and community gatherings.",
  alternates: {
    canonical: "/events",
  },
  openGraph: {
    title: "Events | Bharat Bharati Trust",
    description:
      "Discover Bharat Bharti events including Republic Day, Independence Day, Raksha Bandhan, cultural programmes and community gatherings.",
    url: "/events",
    type: "website",
  },
};

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
