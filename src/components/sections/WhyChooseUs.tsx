import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { iconMap } from "@/lib/icon-map";
import { whyChooseUs } from "@/lib/site-config";

export default function WhyChooseUs() {
  return (
    <section className="bg-ink-950 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The Trusted Choice for Car Owners in Jharkhand"
          light
          description="What sets our garage apart isn't just the tools we use — it's the honesty and consistency behind every job."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <Reveal key={item.title} delay={(index % 4) * 90}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
                  {Icon ? (
                    <Icon className="h-8 w-8 text-brand-red-400" aria-hidden="true" />
                  ) : null}
                  <h3 className="mt-4 font-heading text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-200">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
