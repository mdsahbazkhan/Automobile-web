import Image from "next/image";
import { CalendarCheck, Phone, ShieldCheck, Star, Timer } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import heroWorkshop from "@/assets/hero-workshop.svg";
import { siteConfig } from "@/lib/site-config";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950">
      <Image
        src={heroWorkshop}
        alt="Professional car service workshop bay with a vehicle on the ramp, tools, and diagnostic equipment"
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/80 to-ink-950/40"
        aria-hidden="true"
      />

      <Container className="relative py-24 sm:py-32 lg:py-40">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur">
          Jharkhand&apos;s Trusted Car Garage
        </p>

        <h1 className="mt-6 max-w-3xl font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          Reliable Car Service in Ranchi, Built on{" "}
          <span className="text-brand-red-400">Trust &amp; Genuine Parts</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-200 sm:text-lg">
          {siteConfig.name} is a full-service car repair and maintenance garage
          in Ranchi serving customers across Jharkhand — from Jamshedpur and
          Dhanbad to Bokaro and beyond. Skilled mechanics, honest pricing, and
          quick turnaround, every time.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button href="/contact#book-form" variant="primary" icon={<CalendarCheck className="h-5 w-5" aria-hidden="true" />}>
            Book Service
          </Button>
          <Button
            href={`tel:${siteConfig.phoneE164}`}
            variant="outline-light"
            icon={<Phone className="h-5 w-5" aria-hidden="true" />}
          >
            Call Now
          </Button>
        </div>

        <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <Timer className="h-8 w-8 shrink-0 text-brand-gold-400" aria-hidden="true" />
            <div>
              <dt className="text-xs text-ink-400">Experience</dt>
              <dd className="font-heading text-lg font-bold text-white">
                {siteConfig.yearsOfExperience}+ Years
              </dd>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 shrink-0 text-brand-gold-400" aria-hidden="true" />
            <div>
              <dt className="text-xs text-ink-400">Parts</dt>
              <dd className="font-heading text-lg font-bold text-white">100% Genuine</dd>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Star className="h-8 w-8 shrink-0 text-brand-gold-400" aria-hidden="true" />
            <div>
              <dt className="text-xs text-ink-400">Rated by customers</dt>
              <dd className="font-heading text-lg font-bold text-white">4.8 / 5</dd>
            </div>
          </div>
        </dl>
      </Container>
    </section>
  );
}
