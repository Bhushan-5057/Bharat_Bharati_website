"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, HeartHandshake, Menu, X } from "lucide-react";
import { IMAGES, createSlug, normalizeCityList } from "@/app/lib/uilts";
import { AppDispatch } from "@/store/redux/store";
import { useDispatch, useSelector } from "react-redux";
import { fetchCities } from "@/store/redux/slices/citySlice";
import Notification from "../Notification/notification";
import citiesData from "@/data/cities.json";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openState, setOpenState] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const dispatch = useDispatch<AppDispatch>();

  const { cities } = useSelector((state: any) => state.cities);

  useEffect(() => {
    dispatch(fetchCities());
  }, [dispatch]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
    setOpenState(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setOpenDropdown(null);
        setOpenState(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const presenceStates = (() => {
    const grouped = new Map<string, { name: string; href: string }[]>();
    normalizeCityList(
      Array.isArray(cities) && cities.length > 0 ? cities : citiesData.cities
    ).forEach((city: any) => {
      const stateName = String(city.state || "Other").trim() || "Other";
      const name = city.title || city.name;
      const href = `/cities/${city.slug || createSlug(name || String(city.id), city.id)}`;
      const list = grouped.get(stateName) || [];
      list.push({ name, href });
      grouped.set(stateName, list);
    });

    return Array.from(grouped.entries())
      .sort(([left], [right]) => {
        if (left === "Other") return 1;
        if (right === "Other") return -1;
        return left.localeCompare(right);
      })
      .map(([stateName, stateCities]) => ({
        name: stateName,
        href: `/cities?state=${createSlug(stateName)}`,
        type: "state",
        cities: stateCities,
      }));
  })();

  const toggleDropdown = (name: string) => {
    setOpenDropdown((current) => (current === name ? null : name));
  };

  type PresenceCityLink = { name: string; href: string };
  type NavItem = {
    name: string;
    href?: string;
    dropdown?: {
      name: string;
      href?: string;
      type?: string;
      cities?: PresenceCityLink[];
    }[];
  };

  const navItems: NavItem[] = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/aboutUs" },
    { name: "Activities", href: "/activities" },
    {
      name: "Our Presence",
      href: "/cities",
      dropdown: presenceStates,
    },
    {
      name: "Explore",
      dropdown: [
        { name: "Achievements", href: "/achievements" },
        { name: "Blogs", href: "/blogs" },
        { name: "Gallery - Images", href: "/gallery/photos" },
        { name: "Gallery - Videos", href: "/gallery/videos" },
      ],
    },
    { name: "Events", href: "/events" },
    { name: "Contact Us", href: "/contact-us" },
  ];

  const isActive = (href?: string) => {
    if (!href) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isItemActive = (item: (typeof navItems)[number]) => {
    if (item.href && isActive(item.href)) return true;
    if (item.dropdown) {
      return item.dropdown.some((drop: any) => isActive(drop.href));
    }
    return false;
  };

  const linkClass = (active: boolean) =>
    `relative py-2 transition-colors ${active ? "text-crimson" : "text-ink hover:text-crimson"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-md transition-all duration-300 ${scrolled ? "border-[var(--border)] shadow-sm" : "border-transparent shadow-none"
        }`}
    >
      <Notification />

      <div
        className={`mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 ${scrolled ? "py-2 md:py-2.5" : "py-3 md:py-3.5"
          }`}
      >
        <Link
          href="/"
          className={`block shrink-0 transition-all duration-300 ${scrolled ? "w-32 sm:w-40 md:w-48" : "w-36 sm:w-44 md:w-56 lg:w-60"
            }`}
          aria-label="Bharat Bharati Trust home"
        >
          <Image
            src={IMAGES.LOGO}
            alt="Bharat Bharati Trust"
            width={250}
            height={70}
            className="h-auto w-full"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 text-[15px] font-semibold xl:gap-9 lg:flex" aria-label="Main">
          {navItems.map((item) =>
            item.dropdown ? (
              <div key={item.name} className="group relative py-2">
                {item.href ? (
                  <Link href={item.href} className={`${linkClass(isItemActive(item))} inline-flex items-center gap-1`}>
                    {item.name}
                    <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                    {isItemActive(item) ? (
                      <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-0.5 w-4 rounded-full bg-crimson" />
                    ) : null}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className={`${linkClass(isItemActive(item))} inline-flex items-center gap-1`}
                    aria-expanded={openDropdown === item.name}
                    aria-haspopup="true"
                  >
                    {item.name}
                    <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                    {isItemActive(item) ? (
                      <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-0.5 w-4 rounded-full bg-crimson" />
                    ) : null}
                  </button>
                )}

                <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {item.name === "Our Presence" ? (
                    <div
                      className="flex max-h-80 overflow-hidden rounded-xl border border-[var(--border)] bg-white text-sm font-medium shadow-[var(--shadow-soft)]"
                      onMouseLeave={() => setOpenState(null)}
                    >
                      <ul className="dropdown-scroll max-h-80 min-w-52 overflow-y-auto py-2">
                        {item.dropdown.map((drop: any) => (
                          <li key={drop.name} onMouseEnter={() => setOpenState(drop.name)}>
                            <Link
                              href={drop.href || "#"}
                              className={`flex items-center justify-between gap-3 px-4 py-2.5 transition-colors ${
                                openState === drop.name
                                  ? "bg-cream-dark text-crimson"
                                  : "text-ink hover:bg-cream-dark hover:text-crimson"
                              }`}
                            >
                              {drop.name}
                              <ChevronDown className="h-3.5 w-3.5 -rotate-90" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      {openState ? (
                        <ul className="dropdown-scroll max-h-80 min-w-52 overflow-y-auto border-l border-[var(--border)] py-2">
                          {(item.dropdown.find((drop: any) => drop.name === openState)?.cities || []).map((city: any) => (
                            <li key={city.href}>
                              <Link
                                href={city.href}
                                className={`block px-4 py-2.5 transition-colors ${
                                  isActive(city.href)
                                    ? "bg-crimson text-white"
                                    : "text-ink hover:bg-cream-dark hover:text-crimson"
                                }`}
                              >
                                {city.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ) : (
                  <ul className="dropdown-scroll max-h-72 min-w-52 overflow-y-auto rounded-xl border border-[var(--border)] bg-white py-2 text-sm font-medium shadow-[var(--shadow-soft)]">
                    {item.dropdown.map((drop: any) => (
                      <li key={`${drop.type ?? "link"}-${drop.href ?? drop.name}`}>
                        <Link
                          href={drop.href || "#"}
                          className={`block px-4 py-2.5 transition-colors ${isActive(drop.href)
                              ? "bg-crimson text-white"
                              : "text-ink hover:bg-cream-dark hover:text-crimson"
                            }`}
                        >
                          {drop.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  )}
                </div>
              </div>
            ) : (
              <Link key={item.name} href={item.href ?? "#"} className={linkClass(isActive(item.href))} aria-current={isActive(item.href) ? "page" : undefined}>
                {item.name}
                {isActive(item.href) ? (
                  <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-0.5 w-4 rounded-full bg-crimson" />
                ) : null}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/donation" className="btn btn-primary hidden sm:inline-flex !min-h-10 !px-4 text-sm">
            <HeartHandshake className="h-4 w-4" />
            Donate
          </Link>

          <button
            type="button"
            className="rounded-md p-2 text-ink transition hover:bg-cream-dark lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <Menu className="h-7 w-7" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <>
            <motion.div
              className="fixed inset-0 z-[55] bg-black/40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              id="mobile-navigation"
              className="fixed left-0 top-0 z-[60] flex h-dvh w-[86vw] max-w-sm flex-col overflow-hidden bg-white shadow-2xl lg:hidden"
              initial={{ x: reduceMotion ? 0 : "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: reduceMotion ? 0 : "-100%" }}
              transition={{
                duration: reduceMotion ? 0 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
                <Link href="/" className="block w-40" onClick={() => setMenuOpen(false)}>
                  <Image
                    src={IMAGES.LOGO}
                    alt="Bharat Bharati Trust"
                    width={160}
                    height={55}
                    className="h-auto w-full"
                  />
                </Link>
                <button type="button" onClick={() => setMenuOpen(false)} aria-label="Close menu" className="rounded-md p-2 hover:bg-cream-dark">
                  <X className="h-6 w-6 text-ink" />
                </button>
              </div>

              <nav className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-3 text-[15px] font-medium">
                {navItems.map((item) => (
                  <div key={item.name} className="border-b border-[var(--border)] py-2">
                    {item.dropdown ? (
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          {item.href ? (
                            <Link
                              href={item.href}
                              className={`flex-1 py-2 ${isItemActive(item) ? "text-crimson" : "text-ink"}`}
                              onClick={() => setMenuOpen(false)}
                            >
                              {item.name}
                            </Link>
                          ) : (
                            <span className={`flex-1 py-2 ${isItemActive(item) ? "text-crimson" : "text-ink"}`}>
                              {item.name}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => toggleDropdown(item.name)}
                            className="rounded-md p-2 hover:bg-cream-dark"
                            aria-label={`Toggle ${item.name}`}
                            aria-expanded={openDropdown === item.name}
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${openDropdown === item.name ? "rotate-180" : ""}`}
                            />
                          </button>
                        </div>
                        {openDropdown === item.name ? (
                          <ul className="mb-2 ml-3 space-y-1 border-l border-[var(--border)] pl-3 text-sm font-normal">
                            {item.dropdown.map((drop: any) => (
                              <li key={`${drop.type ?? "link"}-${drop.href ?? drop.name}`}>
                                <div className="flex items-center justify-between gap-2">
                                  <Link
                                    href={drop.href || "#"}
                                    className={`block flex-1 py-1.5 ${isActive(drop.href) ? "text-crimson" : "text-muted hover:text-crimson"}`}
                                    onClick={() => setMenuOpen(false)}
                                  >
                                    {drop.name}
                                  </Link>
                                  {Array.isArray(drop.cities) && drop.cities.length > 0 ? (
                                    <button
                                      type="button"
                                      className="rounded-md p-1.5 hover:bg-cream-dark"
                                      aria-label={`Show cities in ${drop.name}`}
                                      aria-expanded={openState === drop.name}
                                      onClick={() =>
                                        setOpenState((current) => (current === drop.name ? null : drop.name))
                                      }
                                    >
                                      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openState === drop.name ? "rotate-180" : ""}`} />
                                    </button>
                                  ) : null}
                                </div>
                                {openState === drop.name && Array.isArray(drop.cities) ? (
                                  <ul className="mb-1 ml-3 border-l border-[var(--border)] pl-3">
                                    {drop.cities.map((city: any) => (
                                      <li key={city.href}>
                                        <Link
                                          href={city.href}
                                          className={`block py-1.5 ${isActive(city.href) ? "text-crimson" : "text-muted hover:text-crimson"}`}
                                          onClick={() => setMenuOpen(false)}
                                        >
                                          {city.name}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                ) : null}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    ) : (
                      <Link
                        href={item.href ?? "#"}
                        className={`block py-2 ${isActive(item.href) ? "text-crimson" : "text-ink hover:text-crimson"}`}
                        onClick={() => setMenuOpen(false)}
                        aria-current={isActive(item.href) ? "page" : undefined}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}

                <Link href="/donation" className="btn btn-primary mt-5 w-full" onClick={() => setMenuOpen(false)}>
                  <HeartHandshake className="h-4 w-4" />
                  Donate Now
                </Link>
              </nav>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
