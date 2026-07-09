import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GalleryCarousel from "@/components/sections/GalleryCarousel";
import { galleryItems } from "@/lib/site-config";

export default function GalleryPreview() {
  return (
    <section id="gallery" className="scroll-mt-20 bg-ink-100/50 py-20 sm:py-28">
      <Container className="max-w-4xl">
        <SectionHeading
          eyebrow="Our Workshop"
          title="A Glimpse Inside Our Ranchi Garage"
          description="Take a look at our service bays, equipment, and the team behind every repair."
        />

        <div className="mt-14">
          <GalleryCarousel items={galleryItems} />
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-800"
          >
            View Full Gallery
          </Link>
        </div>
      </Container>
    </section>
  );
}
