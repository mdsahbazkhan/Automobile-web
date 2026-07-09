import type { Metadata } from "next";
import { Handshake, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Reveal from "@/components/ui/Reveal";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import OwnerSection from "@/components/sections/OwnerSection";
import CtaBanner from "@/components/sections/CtaBanner";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { serviceAreas, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Kamal Automobile Workshop — a trusted car garage in Jharkhand founded by Mr. Kamal, with 30+ years of experience, skilled mechanics, and genuine spare parts.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity First",
    description:
      "We tell you exactly what your car needs — nothing more, nothing less — and back every repair with genuine parts.",
  },
  {
    icon: Sparkles,
    title: "Skilled Craftsmanship",
    description:
      "Our mechanics train continuously on the latest vehicle technology so every repair is done right the first time.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Satisfaction",
    description:
      "From the first call to the final road test, our goal is a car owner who trusts us with their next service too.",
  },
  {
    icon: Handshake,
    title: "Community Commitment",
    description:
      "As a Ranchi-based garage, we're proud to serve the drivers and families of our own Jharkhand community.",
  },
];

const stats = [
  { label: "Years of Experience", value: `${siteConfig.yearsOfExperience}+` },
  { label: "Cars Serviced", value: "12,000+" },
  { label: "Skilled Mechanics", value: "18" },
  { label: "Districts Served", value: `${serviceAreas.length}` },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "About", url: `${siteConfig.url}/about` },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]} />
      <PageHeader
        eyebrow="About Kamal Automobile Workshop"
        title="Jharkhand's Dependable Car Garage Since 1995"
        description="From a small two-bay workshop to one of Ranchi's most trusted car service centres, our story has always been about honest work and lasting relationships with our customers."
      />

      <section className="bg-white py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <h2 className="font-heading text-3xl font-bold text-ink-900 sm:text-4xl">
                Our Story
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-600">
                {siteConfig.name} was founded by {siteConfig.owner.name} with a
                simple goal: give car owners in Jharkhand a garage they can
                trust completely. What started as a small general-service
                workshop on Booty Road has grown into a full-service car care
                centre handling everything from routine oil changes to
                complex engine and electrical repairs.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                Over the years, we&apos;ve served customers not just from
                Ranchi, but from Jamshedpur, Dhanbad, Bokaro, Hazaribagh,
                Deoghar, Ramgarh, Giridih, Dumka, and Chaibasa — many of whom
                now make the trip specifically because they know their car is
                in safe hands with us. That trust is something we work to earn
                with every single service.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-600">
                Today, our team of {stats[2].value} skilled mechanics uses
                modern diagnostic equipment alongside old-fashioned honest
                communication — because the best car garage in Jharkhand isn&apos;t
                just about tools, it&apos;s about people.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="grid grid-cols-2 gap-5">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-ink-100 bg-ink-100/40 p-6 text-center"
                  >
                    <p className="font-heading text-3xl font-extrabold text-brand-red-600">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm text-ink-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <OwnerSection />

      <section className="bg-ink-100/50 py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-red-600">
              Our Values
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-ink-900 sm:text-4xl">
              What Drives Us Every Day
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 90}>
                <div className="h-full rounded-2xl border border-ink-100 bg-white p-6 text-center shadow-sm">
                  <value.icon className="mx-auto h-9 w-9 text-brand-red-600" aria-hidden="true" />
                  <h3 className="mt-4 font-heading text-base font-semibold text-ink-900">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <WhyChooseUs />
      <CtaBanner />
    </>
  );
}
