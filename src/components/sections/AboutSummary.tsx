import Link from "next/link";
import { Award, HandCoins, ShieldCheck, Users } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site-config";

const highlights = [
  {
    icon: Award,
    title: `${siteConfig.yearsOfExperience}+ Years of Experience`,
    description: "Serving car owners across Ranchi and Jharkhand since 1995.",
  },
  {
    icon: Users,
    title: "Skilled Mechanics",
    description: "Factory-trained technicians for every major car brand.",
  },
  {
    icon: HandCoins,
    title: "Honest Pricing",
    description: "Clear estimates upfront — no surprise charges, ever.",
  },
  {
    icon: ShieldCheck,
    title: "Genuine Spare Parts",
    description: "Only genuine or OEM-approved parts, backed by warranty.",
  },
];

export default function AboutSummary() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <SectionHeading
              eyebrow="About Us"
              title="Ranchi's Dependable Car Garage for Over a Decade"
              align="left"
              description={`${siteConfig.name} was built on a simple idea: car service should be honest, skilled, and stress-free. From routine oil changes to complex engine repairs, our team treats every car — and every customer — with the same care.`}
            />
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-600">
              Whether you live in Ranchi or you&apos;re passing through from
              Jamshedpur, Dhanbad, Bokaro, or anywhere else in Jharkhand, our
              workshop is equipped to get you back on the road quickly and
              safely.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-red-600 hover:text-brand-red-700"
            >
              Learn more about our story →
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {highlights.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <div className="h-full rounded-2xl border border-ink-100 bg-ink-100/40 p-6 transition-shadow hover:shadow-md">
                  <item.icon className="h-8 w-8 text-brand-red-600" aria-hidden="true" />
                  <h3 className="mt-4 font-heading text-base font-semibold text-ink-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
