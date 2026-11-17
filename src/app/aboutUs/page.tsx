import EkBhartiSection from "../components/EkBharatSection/EkBharatSection";
import VisionMissionSection from "../components/VisionMissionSection/VisionMissionSection";
import AboutHero from "../ui/aboutHero";
import TrustCertificates from "../components/TrustCertificates";
import AboutJourney from "../components/AboutJourney";
import AboutObjectives from "../components/AboutObjective";
import ImpactStats from "../components/ImpactStats/ImpactStats";
import CoreValues from "../components/CoreValues/CoreValues";
import LeadershipTeam from "../components/LeadershipTeam/LeadershipTeam";

export default function AboutUsPage() {
  return (
    <main
      className="bg-white"
      style={{ fontFamily: "var(--font-outfit)" }}
    >
      {/* Hero */}
      <AboutHero />

      {/* Ek Bharat Section */}
      <EkBhartiSection />

      {/* Vision & Mission */}
      <VisionMissionSection />

      {/* About Bharat Bharti */}
      <AboutJourney />

      {/* Objectives */}
      <AboutObjectives />

      {/* Impact Stats */}
      <ImpactStats />

      {/* Core Values */}
      <CoreValues />

      {/* Leadership & Team */}
      <LeadershipTeam />

      {/* Certificates */}
      <TrustCertificates />
    </main>
  );
}