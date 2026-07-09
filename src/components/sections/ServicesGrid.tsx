import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/lib/site-config";

export default function ServicesGrid() {
  return (
    <section id="services" className="scroll-mt-20 bg-ink-100/50 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="What We Offer"
          title="Complete Car Repair & Maintenance Services"
          description="From routine servicing to major repairs, our Ranchi workshop covers everything your car needs — for every major brand on Jharkhand's roads."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 3) * 90}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-800"
          >
            View All Services &amp; Pricing
          </Link>
        </div>
      </Container>
    </section>
  );
}
