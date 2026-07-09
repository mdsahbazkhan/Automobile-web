import { Quote, Star } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/lib/site-config";

export default function Testimonials() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Customer Reviews"
          title="What Car Owners Across Jharkhand Say"
          description="Real feedback from customers in Ranchi and beyond who trust us with their cars."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={(index % 3) * 90}>
              <figure className="flex h-full flex-col rounded-2xl border border-ink-100 bg-ink-100/40 p-6">
                <Quote className="h-7 w-7 text-brand-red-500/40" aria-hidden="true" />
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-700">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div className="mt-5 flex items-center gap-1" aria-label={`Rated ${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < testimonial.rating
                          ? "fill-brand-red-500 text-brand-red-500"
                          : "text-ink-200"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <figcaption className="mt-3 font-heading text-sm font-semibold text-ink-900">
                  {testimonial.name}
                  <span className="block text-xs font-normal text-ink-400">
                    {testimonial.location}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
