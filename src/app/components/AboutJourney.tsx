import SectionHeading from "@/app/ui/SectionHeading";

export default function AboutJourney() {
  const milestones = [
    {
      year: "2005",
      title: "The Beginning",
      description:
        "Bharat Bharti was started in 2005 with the objective of strengthening the idea of national unity and emotional integration among citizens.",
      accent: "text-saffron",
    },
    {
      year: "2010",
      title: "Trust Registration",
      description:
        "Bharat Bharti was registered as a Trust in 2010, providing an institutional foundation for its continuing work and initiatives.",
      accent: "text-green-trust",
    },
    {
      year: "2011",
      title: "National Integration",
      description:
        "The Bharat Bharti programme received the blessing of Shri Narendra Modi in 2011, when he was serving as the Chief Minister of Gujarat.",
      accent: "text-crimson",
    },
  ];

  return (
    <section className="section-shell bg-cream-dark">
      <div className="container-trust">
        <SectionHeading eyebrow="OUR JOURNEY" title="The Journey of Bharat Bharti" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {milestones.map((item) => (
            <article key={item.year} className="card-trust p-7">
              <span className={`text-4xl font-bold ${item.accent}`}>{item.year}</span>
              <h3 className="mt-4 text-xl font-bold text-ink">{item.title}</h3>
              <p className="mt-3 leading-[1.8] text-muted">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
