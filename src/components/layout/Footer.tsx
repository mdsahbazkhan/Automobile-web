import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { navLinks, serviceAreas, services, siteConfig } from "@/lib/site-config";
import logoMark from "@/assets/logo-mark.svg";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-800 bg-ink-950 text-ink-200">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 font-heading text-lg font-bold text-white">
            <Image
              src={logoMark}
              alt={`${siteConfig.name} logo`}
              width={36}
              height={36}
              className="h-9 w-9 rounded-lg"
            />
            {siteConfig.name}
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-ink-400">
            {siteConfig.tagline}. Trusted car repair and servicing for
            customers across Ranchi and travellers throughout Jharkhand.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={siteConfig.social.facebook}
              aria-label="Kamal Automobile Workshop on Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-800 transition-colors hover:bg-brand-red-600"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.social.instagram}
              aria-label="Kamal Automobile Workshop on Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-800 transition-colors hover:bg-brand-red-600"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.social.youtube}
              aria-label="Kamal Automobile Workshop on YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-800 transition-colors hover:bg-brand-red-600"
            >
              <YoutubeIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Quick Links
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Our Services
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.slice(0, 6).map((service) => (
              <li key={service.slug}>
                <Link href={`/services#${service.slug}`} className="transition-colors hover:text-white">
                  {service.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="font-medium text-brand-red-400 hover:text-brand-red-300">
                View all services →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Contact Us
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red-400" aria-hidden="true" />
              <span>
                {siteConfig.address.line1}, {siteConfig.address.line2},{" "}
                {siteConfig.address.city}, {siteConfig.address.state}{" "}
                {siteConfig.address.postalCode}
              </span>
            </li>
            <li>
              <a
                href={`tel:${siteConfig.phoneE164}`}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-red-400" aria-hidden="true" />
                {siteConfig.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-ink-800">
        <Container className="flex flex-col gap-2 py-6 text-xs text-ink-400">
          <p>
            Proudly serving {serviceAreas.join(", ")} and surrounding areas
            across Jharkhand.
          </p>
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
}
