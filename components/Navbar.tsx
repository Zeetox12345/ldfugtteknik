"use client";

import { useEffect, useState } from "react";
import { phoneHref } from "@/components/shared";

const links = [
  ["Fugtcheck", "#fugtcheck"],
  ["Komplet Anlæg", "#komplet-anlaeg"],
  ["Rørføring", "#roerforing"],
  ["Serviceaftale", "#serviceaftale"],
  ["Om Os", "#om-os"],
  ["Kontakt", "#kontakt"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navClasses = scrolled
    ? "bg-white/95 text-deep shadow-sm backdrop-blur-md"
    : "bg-transparent text-white";

  return (
    <header className={`sticky top-0 z-50 -mb-20 transition-colors ${navClasses}`}>
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-heading text-xl font-bold text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
        >
          LD Fugtteknik
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium transition-colors hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              {label}
            </a>
          ))}
          <a
            href={phoneHref}
            aria-label="Ring til LD Fugtteknik på 20 40 42 06"
            className="rounded bg-accent px-4 py-2 font-heading text-sm font-semibold text-white transition-colors hover:bg-mid focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
          >
            Ring nu
          </a>
        </div>

        <button
          type="button"
          aria-label="Åbn navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded border border-current/25 md:hidden focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
            <path
              d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </nav>

      <div
        className={`md:hidden ${
          open ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-full opacity-0"
        } fixed right-0 top-20 w-full max-w-sm bg-white p-6 text-deep shadow-xl transition-all`}
      >
        <div className="grid gap-4">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded px-2 py-2 font-heading font-semibold hover:bg-offwhite focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {label}
            </a>
          ))}
          <a
            href={phoneHref}
            aria-label="Ring til LD Fugtteknik på 20 40 42 06"
            className="mt-2 rounded bg-accent px-5 py-3 text-center font-heading font-semibold text-white hover:bg-mid focus:outline-none focus:ring-2 focus:ring-accent"
          >
            Ring nu
          </a>
        </div>
      </div>
    </header>
  );
}
