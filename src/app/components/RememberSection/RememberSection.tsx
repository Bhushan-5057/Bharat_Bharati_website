import { IMAGES } from "@/app/lib/uilts";
import Image from "next/image";
import Reveal from "@/app/ui/Reveal";
import SectionHeading from "@/app/ui/SectionHeading";

export default function RememberSection() {
  return (
    <section className="section-shell overflow-hidden bg-white">
      <div className="container-trust">
        <SectionHeading
          align="left"
          eyebrow="Remembering Sardar Patel"
          title="THE UNIFIER OF INDIA"
        />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <div className="img-frame aspect-[4/3]">
              <Image
                src={IMAGES.SardaPatel}
                alt="Sardar Patel"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-top"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-5 text-[1.05rem] leading-[1.8] text-muted">
            <p>
              Vallabhbhai Jhaverbhai Patel, commonly known as Sardar Patel, who
              served as the first Deputy Prime Minister and Home Minister of
              India from 1947 to 1950, was also known as the &quot;unifier and the
              principal architect of modern India&quot;.
            </p>
            <p>
              The 565 self-governing princely states under direct British rule
              had been released from British suzerainty under his leadership by
              the Indian Independence Act 1947.
            </p>
            <p>
              He used his skills to consolidate India, which lay in a
              fragmented and fluid state at the time of independence in 1947.
              With his commitment to national integration, Patel persuaded
              almost every princely state to accede to India, earning him the
              nickname &quot;Iron Man of India&quot;.
            </p>
            <p>
              He is indeed the epitome of national unity and integrity.
              Participated in several movements against Britishers, Vallabhbhai
              Patel was born on October 31, 1875, in Nadiad city of Kheda
              district, Gujarat.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
