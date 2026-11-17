import { Award } from "lucide-react";
import HeroSection from "./HeroSection";

type AchievementHeroProps = {
  subtitle?: string;
  title?: string;
  description?: string;
};

export default function AchievementHero({
  subtitle = "BHARAT BHARTI",
  title = "Our Achievements",
  description = "Bharat Bharti documents the trust's work across community support, donations, cultural initiatives and public service that help build a stronger, united and culturally aware India.",
}: AchievementHeroProps) {
  return (
    <HeroSection
      subtitle={subtitle}
      title={title}
      description={description}
      icon={<Award className="h-5 w-5 text-navy" aria-hidden />}
    />
  );
}
