"use client";

import { Heart, Users, Lightbulb, Shield } from "lucide-react";
import SectionHeading from "@/app/ui/SectionHeading";

export default function CoreValues() {
  const values = [
    {
      icon: Heart,
      title: "Unity in Diversity",
      description:
        "Celebrating India's rich cultural tapestry while strengthening the bonds that connect us as one nation.",
    },
    {
      icon: Users,
      title: "Inclusive Participation",
      description:
        "Engaging citizens from all walks of life, regions, and communities in nation-building activities.",
    },
    {
      icon: Lightbulb,
      title: "Cultural Awareness",
      description:
        "Promoting understanding and appreciation of India's heritage, traditions, and artistic expressions.",
    },
    {
      icon: Shield,
      title: "National Integrity",
      description:
        "Strengthening the emotional bonds and commitment of every citizen towards India's unity and sovereignty.",
    },
  ];

  return (
    <section className="section-shell bg-[linear-gradient(160deg,#f4f1ea_0%,#ffffff_50%,#eef4ef_100%)]">
      <div className="container-trust">
        <SectionHeading
          eyebrow="FOUNDATION"
          title="Our Core Values"
          description="These guiding principles shape everything we do and drive our commitment to national integration and cultural preservation."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <article key={value.title} className="card-trust flex items-start gap-4 border-l-4 border-saffron p-6 sm:p-8">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy sm:text-xl">{value.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{value.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
