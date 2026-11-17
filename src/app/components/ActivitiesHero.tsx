import { BookOpen } from "lucide-react";
import HeroSection from "./HeroSection";

type ActivitiesHeroProps = {
  subtitle?: string;
  title?: string;
  description?: string;
};

export default function ActivitiesHero({
  subtitle = "BHARAT BHARTI",
  title = "Our Activities",
  description = "We create meaningful, community-centered programmes that strengthen culture, education, service and national unity across the country.",
}: ActivitiesHeroProps) {
  return (
    <HeroSection
      subtitle={subtitle}
      title={title}
      description={description}
      icon={<BookOpen className="h-5 w-5 text-navy" aria-hidden />}
    />
  );
}
