"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site-config";
import logoMark from "@/assets/logo-mark.svg";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-300 ${
        scrolled
          ? "border-ink-800/10 bg-ink-950/95 backdrop-blur supports-[backdrop-filter]:bg-ink-950/80"
          : "border-transparent bg-ink-950"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-lg font-bold text-white"
        >
          <Image
            src={logoMark}
            alt={`${siteConfig.name} logo`}
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg"
          />
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-sm font-medium transition-colors hover:text-brand-red-400 ${
                    isActive ? "text-brand-red-400" : "text-ink-200"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${siteConfig.phoneE164}`}
            className="inline-flex items-center gap-2 rounded-full bg-brand-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-700"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex items-center justify-center rounded-md p-2 text-white md:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open ? (
        <div id="mobile-menu" className="border-t border-ink-800 bg-ink-950 md:hidden">
          <ul className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-md px-3 py-2.5 text-base font-medium ${
                      isActive
                        ? "bg-ink-800 text-brand-red-400"
                        : "text-ink-200 hover:bg-ink-800 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="mt-2">
              <a
                href={`tel:${siteConfig.phoneE164}`}
                className="flex items-center justify-center gap-2 rounded-full bg-brand-red-600 px-5 py-3 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now: {siteConfig.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  );
}
