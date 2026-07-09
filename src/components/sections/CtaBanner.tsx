import { CalendarCheck, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export default function CtaBanner({
  title = "Ready to Get Your Car Serviced?",
  description = "Book a free inspection today and experience honest, reliable car care in Ranchi.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-gradient-to-br from-brand-red-600 to-brand-red-700 py-16 sm:py-20">
      <Container className="flex flex-col items-center gap-6 text-center">
        <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
          {title}
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
          {description}
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
          <Button
            href="/contact#book-form"
            variant="ghost"
            icon={<CalendarCheck className="h-5 w-5" aria-hidden="true" />}
          >
            Book Service
          </Button>
          <Button
            href={`tel:${siteConfig.phoneE164}`}
            variant="outline-light"
            icon={<Phone className="h-5 w-5" aria-hidden="true" />}
          >
            Call Now: {siteConfig.phoneDisplay}
          </Button>
        </div>
      </Container>
    </section>
  );
}
