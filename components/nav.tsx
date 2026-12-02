"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const LINKS = [
  { label: "For Law Firms", href: "#legal" },
  { label: "Sourcing & Compliance", href: "#sourcing" },
  { label: "For Affiliates", href: "#affiliates" },
  { label: "For Advertisers", href: "#advertisers" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("nav-sentinel");
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { rootMargin: "-8px 0px 0px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`absolute inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-ink/40 backdrop-blur-md border-b border-line/40 py-3" : "bg-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-[1320px] items-center justify-between px-6 sm:px-8">
        {/* Left Logo */}
        <a href="#top" className="flex items-center">
          <Image src="/logo2.png" alt="EdgeStack Logo" width={140} height={35} className="h-8 w-auto object-contain" />
        </a>

        {/* Right Links */}
        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] text-mute transition-colors hover:text-bone font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center text-bone md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 block h-px w-5 bg-current transition-transform duration-300 ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 block h-px w-5 bg-current transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 block h-px w-5 bg-current transition-transform duration-300 ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-line bg-ink/95 px-5 py-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2.5 text-[15px] text-mute transition-colors hover:bg-panel hover:text-bone"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}


