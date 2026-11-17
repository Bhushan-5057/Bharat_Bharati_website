import Image from "next/image";
import { IMAGES } from "@/app/lib/uilts";
import { Check } from "lucide-react";
import Reveal from "@/app/ui/Reveal";

const missionPoints = [
  "Let people from various regions and communities living in the same city come together to bring alive the vision of a Mini India.",
  "Let the light of mutual harmony dispel the fog of narrow regionalism.",
  "Let every person be connected to one another.",
  "Let every person be rooted in the soil of this nation.",
  "Let a deep devotion to India awaken in every heart.",
];

export default function VisionMissionSection() {
  return (
    <section className="overflow-hidden">
      <div className="section-shell bg-white">
        <div className="container-trust grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <Reveal>
            <div className="img-frame aspect-[16/11]">
              <Image
                src={IMAGES.VISION}
                alt="Our Vision"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="eyebrow">OUR VISION</p>
            <h2 className="heading-section mt-3">A garden of many flowers, one soil</h2>
            <div
              className="ml-0 mt-4 h-1 w-24 rounded-full"
              style={{
                background:
                  "linear-gradient(to right, #FF9933, #FFFFFF, #138808)",
              }}
            />
            <div className="mt-6 space-y-4 text-[1.05rem] leading-[1.8] text-muted">
              <p>
                Let Indian society blossom like a beautiful garden filled with
                diverse flowers, nurturing the distinct identities of caste, sect,
                region, and language, while maintaining harmony among all.
              </p>
              <p>
                Through festivals, celebrations, dances, art, and traditions, let
                every citizen experience the sacred stream of our cultural heritage.
              </p>
              <p>
                May the rich life of this land—lofty like the Himalayas and deep
                like the ocean—serve as an inspiration to the entire world.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="section-shell bg-cream-dark">
        <div className="container-trust grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <Reveal className="order-2 md:order-1">
            <p className="eyebrow">OUR MISSION</p>
            <h2 className="heading-section mt-3">Harmony that takes root</h2>
            <div
              className="ml-0 mt-4 h-1 w-24 rounded-full"
              style={{
                background:
                  "linear-gradient(to right, #FF9933, #FFFFFF, #138808)",
              }}
            />
            <ul className="mt-6 space-y-4">
              {missionPoints.map((text) => (
                <li key={text} className="flex items-start gap-3 text-[1.05rem] leading-[1.75] text-muted">
                  <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-trust text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="order-1 md:order-2">
            <div className="img-frame aspect-[16/11]">
              <Image
                src={IMAGES.MISSION}
                alt="Our Mission"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
