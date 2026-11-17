"use client";

import { Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function SocialIcons() {
  const [showIcons, setShowIcons] = useState(false);

  useEffect(() => {
    const banner = document.getElementById("banner-section");
    if (!banner) {
      setShowIcons(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setShowIcons(!entry.isIntersecting);
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(banner);
    return () => observer.disconnect();
  }, []);

  const links = [
    {
      href: "https://www.instagram.com/reel/DJMGl1HsIed/?igsh=MTdkYzVnZmRwbW1kcA%3D%3D",
      label: "Instagram",
      icon: Instagram,
    },
    {
      href: "https://www.facebook.com/people/Bharat-Bharati/100093554624944/",
      label: "Facebook",
      icon: Facebook,
    },
    {
      href: "https://x.com/bharat_bha92619",
      label: "X",
      icon: Twitter,
    },
  ];

  return (
    <div
      className={`fixed top-1/3 left-4 z-40 hidden flex-col gap-3 transition-all duration-500 lg:flex ${
        showIcons ? "translate-x-0 opacity-100" : "pointer-events-none -translate-x-8 opacity-0"
      }`}
    >
      {links.map(({ href, label, icon: Icon }) => (
        <Link
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="rounded-full border border-[var(--border)] bg-white p-2.5 text-navy shadow-sm transition hover:-translate-y-0.5 hover:border-navy hover:text-crimson"
        >
          <Icon className="h-4 w-4" />
        </Link>
      ))}
    </div>
  );
}
