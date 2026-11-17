import SectionHeading from "@/app/ui/SectionHeading";

const objectives = [
  {
    number: "01",
    title: "National Integration",
    description:
      "Promote a strong sense of national unity by encouraging people from different regions and communities to understand and appreciate one another.",
  },
  {
    number: "02",
    title: "Unity in Diversity",
    description:
      "Celebrate India's cultural, linguistic and social diversity while strengthening the shared identity that connects citizens across the country.",
  },
  {
    number: "03",
    title: "Cultural Awareness",
    description:
      "Encourage citizens and younger generations to understand India's rich heritage, traditions, customs and cultural practices.",
  },
  {
    number: "04",
    title: "Youth Participation",
    description:
      "Create opportunities for young people to participate in programmes and activities that encourage responsible citizenship and national consciousness.",
  },
  {
    number: "05",
    title: "Inter-State Understanding",
    description:
      "Encourage interaction between people from different parts of India so that regional differences become opportunities for learning and collaboration.",
  },
  {
    number: "06",
    title: "Shared National Identity",
    description:
      "Strengthen the emotional bonds that connect citizens and encourage a common commitment towards the unity and integrity of India.",
  },
];

export default function AboutObjectives() {
  return (
    <section className="section-shell bg-white">
      <div className="container-trust">
        <SectionHeading
          align="left"
          eyebrow="WHAT WE STAND FOR"
          title="Our Objectives"
          description="Bharat Bharti's work is centred around creating greater awareness of India's unity, diversity, heritage and shared national identity."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {objectives.map((item) => (
            <article key={item.number} className="card-trust group p-6 sm:p-7">
              <span className="text-sm font-bold text-crimson">{item.number}</span>
              <h3 className="mt-3 mb-3 text-xl font-bold text-ink transition-colors group-hover:text-crimson">
                {item.title}
              </h3>
              <p className="leading-[1.8] text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
