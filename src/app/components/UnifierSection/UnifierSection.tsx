import { IMAGES } from "@/app/lib/uilts";
import Image from "next/image";
import Reveal from "@/app/ui/Reveal";

export default function UnifierSection() {
  return (
    <section className="section-shell overflow-hidden bg-[linear-gradient(120deg,#ffffff_0%,#f7f4ee_55%,#eef3f8_100%)]">
      <div className="container-trust grid items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
        <Reveal>
          <div className="mx-auto max-w-sm">
            <Image
              src={IMAGES.MODIJI}
              alt="Hon’ble Prime Minister Shri Narendra Modi"
              width={400}
              height={400}
              className="h-auto w-full object-contain"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="eyebrow">31 October 2015 · Rashtriya Ekta Divas</p>
          <h2 className="heading-section mt-3 text-navy">THE UNIFIER OF INDIA</h2>
          <div
            className="ml-0 mt-4 h-1 w-24 rounded-full"
            style={{
              background:
                "linear-gradient(to right, #FF9933, #FFFFFF, #138808)",
            }}
          />
          <blockquote className="mt-6 border-l-4 border-saffron pl-5 text-[1.05rem] leading-[1.85] text-muted">
            On <span className="font-semibold text-ink">31st October, 2015</span>, while celebrating{" "}
            <span className="font-semibold text-crimson">Rashtriya Ekta Divas</span> to commemorate the birth anniversary of{" "}
            <span className="font-semibold text-ink">Sardar Vallabhbhai Patel</span>, Hon’ble{" "}
            <span className="font-semibold text-ink">Prime Minister Shri Narendra Modi</span> stated that{" "}
            <span className="text-navy">cultural diversity is a joy</span> that ought to be celebrated through mutual interaction and
            reciprocity between people of different States and UTs so that a{" "}
            <span className="font-semibold text-ink">common spirit of understanding</span> resonates throughout the country.
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
