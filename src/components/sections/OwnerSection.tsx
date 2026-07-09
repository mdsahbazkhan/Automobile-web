import Image from "next/image";
import { Award } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import ownerPhoto from "@/assets/owner-kamal.jpg";
import { siteConfig } from "@/lib/site-config";


export default function OwnerSection() {
  return (
    <section className="bg-ink-100/50 py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,280px)_1fr]">
          <Reveal className="mx-auto w-full max-w-70 lg:mx-0">
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-lg">
              <Image
                src={ownerPhoto}
                alt={`Portrait of ${siteConfig.owner.name}, ${siteConfig.owner.title} of ${siteConfig.name}`}
                fill
                sizes="(max-width: 1024px) 60vw, 280px"
                placeholder="blur"
                className="object-cover object-top"
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-red-600">
              Meet the Founder
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-ink-900 sm:text-4xl">
              {siteConfig.owner.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-brand-gold-700">
              {siteConfig.owner.title}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-600">
              {siteConfig.owner.bio}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink-100/70 px-4 py-2 text-sm font-semibold text-ink-900">
              <Award className="h-4 w-4 text-brand-gold-700" aria-hidden="true" />
              {siteConfig.yearsOfExperience}+ years fixing cars in Ranchi
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
