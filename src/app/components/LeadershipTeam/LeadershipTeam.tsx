import Link from "next/link";
import { HeartHandshake } from "lucide-react";
import SectionHeading from "@/app/ui/SectionHeading";

export default function LeadershipTeam() {
  const leaders = [
    {
      name: "Visionary Leadership",
      title: "Founded with a Purpose",
      description:
        "Bharat Bharti was established by visionary leaders committed to strengthening national integration and promoting unity in diversity across India.",
    },
    {
      name: "Dedicated Team",
      title: "National Executive Council",
      description:
        "Our experienced team of dedicated professionals and volunteers work tirelessly to bring our vision to life through impactful programs and initiatives.",
    },
    {
      name: "Community Partners",
      title: "Collaborative Approach",
      description:
        "We work closely with community organizations, cultural institutions, and civil society to create meaningful experiences for citizens.",
    },
  ];

  return (
    <section className="section-shell bg-white">
      <div className="container-trust">
        <SectionHeading
          eyebrow="PEOPLE"
          title="Leadership & Team"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {leaders.map((leader) => (
            <article key={leader.name} className="card-trust p-7">
              <h3 className="text-xl font-bold text-navy">{leader.name}</h3>
              <p className="mt-1 font-semibold text-crimson">{leader.title}</p>
              <p className="mt-4 leading-7 text-muted">{leader.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-navy px-6 py-10 text-center text-white md:mt-16 md:px-12 md:py-12">
          <h3 className="text-2xl font-bold md:text-3xl !text-white">Join Our Mission</h3>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/85">
            We invite citizens, organizations, and volunteers to be part of this
            transformative journey towards a united and harmonious India.
          </p>
          <Link href="/contact-us" className="btn btn-secondary mt-6">
            <HeartHandshake className="h-4 w-4" />
            Get Involved
          </Link>
        </div>
      </div>
    </section>
  );
}
