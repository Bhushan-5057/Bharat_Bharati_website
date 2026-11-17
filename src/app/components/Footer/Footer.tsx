"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  MapPin,
  ArrowRight,
  HeartHandshake,
  Mail,
} from "lucide-react";
import { IMAGES } from "@/app/lib/uilts";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/aboutUs" },
  { label: "Achievements", href: "/achievements" },
  { label: "Events", href: "/events" },
  { label: "Activities", href: "/activities" },
  { label: "Blogs", href: "/blogs" },
];

const moreLinks = [
  { label: "Gallery", href: "/gallery/photos" },
  { label: "Videos", href: "/gallery/videos" },
  { label: "Donation", href: "/donation" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Our Vision", href: "/aboutUs" },
];

const topCities = [
  { label: "Pune", href: "/cities/pune" },
  { label: "Mumbai", href: "/cities/mumbai" },
  { label: "Ahmedabad", href: "/cities/ahmedabad" },
  { label: "Surat", href: "/cities/surat" },
  { label: "Jaipur", href: "/cities/jaipur" },
  { label: "Delhi", href: "/cities/delhi" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/story.php?story_fbid=570215739440242&id=100093554624944&mibextid=wwXIfr&rdid=94mYTmXOvooaQYwS",
    icon: Facebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/reel/DJMGl1HsIed/?igsh=MTdkYzVnZmRwbW1kcA%3D%3D",
    icon: Instagram,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCarpJaJuz_c7pDGJFkZx_9Q",
    icon: Youtube,
  },
  {
    label: "X",
    href: "https://x.com/bharat_bha92619",
    icon: Twitter,
  },
];

export default function Footer() {
  return (
    <footer className="w-full text-white">
      <div className="bg-navy-deep">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-14 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-[1.4fr_0.8fr_0.8fr_0.9fr]">
            <div>
              <Link href="/" className="inline-flex rounded-xl bg-white p-3">
                <span className="block w-44 md:w-52">
                  <Image
                    src={IMAGES.LOGO1}
                    alt="Bharat Bharati Trust"
                    width={220}
                    height={70}
                    className="h-auto w-full"
                  />
                </span>
              </Link>

              <p className="mt-5 max-w-md text-sm leading-7 text-white/80 md:text-[15px]">
                Bharat Bharati is a people-first platform dedicated to national unity,
                cultural pride, and community development across India.
              </p>

              <div className="mt-5 space-y-3 text-sm text-white/80">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>Bharat Bharti Trust, India</span>
                </p>
                <p className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>Serving communities through unity, culture, and service.</span>
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.16em] !text-gold">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="group inline-flex items-center gap-2 hover:text-white">
                      <ArrowRight className="h-3.5 w-3.5 text-gold transition group-hover:translate-x-1" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.16em] !text-gold">
                More
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                {moreLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="group inline-flex items-center gap-2 hover:text-white">
                      <ArrowRight className="h-3.5 w-3.5 text-gold transition group-hover:translate-x-1" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.16em] !text-gold">
                Our Presence
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 text-sm text-white/80">
                {topCities.map((city) => (
                  <li key={city.label}>
                    <Link href={city.href} className="inline-flex items-center gap-2 hover:text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-trust" />
                      {city.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <Link href="/donation" className="btn btn-secondary mt-6 !min-h-10 !px-5 text-sm">
                <HeartHandshake className="h-4 w-4" />
                Donate Now
              </Link>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-7 md:flex-row">
            <div className="flex items-center gap-3">
              <img src={IMAGES.THK} alt="Thank You" className="h-10 w-auto object-contain opacity-95" />
              <p className="text-sm font-semibold tracking-[0.18em]">
                <span className="text-saffron">Vande</span>{" "}
                <span className="text-green-trust">Mataram</span>
              </p>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-full border border-white/15 bg-white/5 p-2.5 transition hover:-translate-y-0.5 hover:bg-white/10"
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#041c33] py-3.5 text-xs text-white/70 md:text-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:px-6 lg:flex-row lg:px-8">
          <p>
            &copy; {new Date().getFullYear()} Bharat Bharti. All Rights Reserved.
          </p>
          <p className="text-center lg:text-right">
            Designed &amp; Developed by{" "}
            <a
              href="https://koliinfotech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/90 hover:text-white"
            >
              Koliinfotech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
