import { CalendarDays } from "lucide-react";
import HeroSection from "./HeroSection";

type EventsHeroProps = {
  subtitle?: string;
  title?: string;
  description?: string;
};

export default function EventsHero({
  subtitle = "BHARAT BHARTI",
  title = "Our Events",
  description = "We bring communities together through meaningful events, cultural celebrations, service initiatives, and celebrations that strengthen national unity.",
}: EventsHeroProps) {
  return (
    <HeroSection
      subtitle={subtitle}
      title={title}
      description={description}
      icon={<CalendarDays className="h-5 w-5 text-navy" aria-hidden />}
    />
  );
}
