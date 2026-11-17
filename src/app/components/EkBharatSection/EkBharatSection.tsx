import { IMAGES } from "@/app/lib/uilts";
import Image from "next/image";
import Reveal from "@/app/ui/Reveal";
import SectionHeading from "@/app/ui/SectionHeading";

export default function EkBhartiSection() {
  return (
    <section className="section-shell overflow-hidden bg-cream">
      <div className="container-trust">
        <SectionHeading
          align="left"
          eyebrow="BHARAT BHARTI"
          title="EK BHARAT, SHRESHTHA BHARAT"
        />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal>
            <div className="img-frame aspect-[4/3] w-full">
              <Image
                src={IMAGES.Ek_Bharat}
                alt="Ek Bharat Shreshtha Bharat"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-5">
            <p className="text-[1.05rem] leading-[1.8] text-muted">
              The{" "}
              <span className="font-semibold text-navy">
                Ek Bharat, Shreshtha Bharat
              </span>{" "}
              programme of the Government of India is making great efforts to
              strengthen the concept of{" "}
              <span className="font-semibold text-crimson">Rashtriya Ekatmta</span>,
              which was started by{" "}
              <span className="font-semibold text-ink">Bharat Bharti</span> in 2005.
            </p>
            <p className="text-[1.05rem] leading-[1.8] text-muted">
              To realize the{" "}
              <span className="font-semibold text-ink">‘New India One India’</span>{" "}
              vision of the{" "}
              <span className="font-semibold text-ink">Hon’ble PM Shri Narendra Modi</span>,
              a national-level mass movement is required.
            </p>
            <p className="text-[1.05rem] leading-[1.8] text-muted">
              <span className="font-semibold text-ink">Bharat Bharti</span> was
              started in 2005. Registered as a Trust in{" "}
              <span className="font-semibold text-ink">2010</span>.
            </p>
            <p className="text-[1.05rem] leading-[1.8] text-muted">
              <span className="font-semibold text-ink">Hon’ble PM Shri Narendra Modi</span>{" "}
              blessed the Bharat Bharti program in{" "}
              <span className="font-semibold text-ink">2011</span> when he was the{" "}
              <span className="font-semibold text-ink">Chief Minister of Gujarat</span>.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
