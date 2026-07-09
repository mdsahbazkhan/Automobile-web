import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ServiceCard from "@/components/ui/ServiceCard";
import Reveal from "@/components/ui/Reveal";
import CtaBanner from "@/components/sections/CtaBanner";
import { JsonLd, breadcrumbSchema, servicesSchema } from "@/lib/schema";
import { services, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Car Repair & Service Prices in Ranchi",
  description:
    "Explore all car repair and maintenance services offered by Kamal Automobile Workshop — from general service and engine repair to AC gas refill, denting-painting, and 24x7 breakdown assistance.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Services", url: `${siteConfig.url}/services` },
        ])}
      />
      <JsonLd data={servicesSchema()} />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }]} />
      <PageHeader
        eyebrow="Our Services"
        title="Complete Car Care, Under One Roof"
        description="Every service is backed by transparent pricing, genuine parts, and mechanics who explain exactly what your car needs — no guesswork, no upselling."
      />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 90}>
                <ServiceCard service={service} showBullets />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Not Sure Which Service You Need?"
        description="Call our Ranchi workshop or send us a message — we'll help you figure out the right service and give you an honest estimate."
      />
    </>
  );
}
