import HeroSection from "@/app/components/HeroSection";
import { Info } from "lucide-react";

export default function AboutHero() {
  return (
    <HeroSection
      subtitle="ABOUT BHARAT BHARTI"
      title="Building a Stronger and United India"
      description="Bharat Bharti is committed to strengthening national integration, promoting unity in diversity, and encouraging citizens to develop a deeper understanding of India's cultural, social and national identity."
      icon={<Info className="h-5 w-5 text-navy" aria-hidden />}
    />
  );
}
