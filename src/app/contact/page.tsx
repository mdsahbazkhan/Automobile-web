import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ContactForm from "@/components/sections/ContactForm";
import ContactInfo from "@/components/sections/ContactInfo";
import ContactMap from "@/components/sections/ContactMap";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { serviceAreas, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Kamal Automobile Workshop for car service bookings, breakdown assistance, or general enquiries. Call, WhatsApp, or visit our Ranchi workshop.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Contact", url: `${siteConfig.url}/contact` },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} />
      <PageHeader
        eyebrow="Contact Us"
        title="Book Your Car Service in Ranchi"
        description="Reach out for bookings, breakdown help, or a free inspection. Our team responds quickly by call or WhatsApp."
      />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="space-y-8">
              <ContactInfo />
              <ContactMap />
            </div>
            <ContactForm />
          </div>

          <p className="mx-auto mt-16 max-w-3xl text-center text-sm text-ink-500">
            While our workshop is based in Ranchi, we regularly assist
            customers travelling from {serviceAreas.slice(1).join(", ")} —
            call ahead to schedule a convenient time.
          </p>
        </Container>
      </section>
    </>
  );
}
