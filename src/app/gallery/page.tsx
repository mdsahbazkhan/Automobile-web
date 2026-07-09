import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import GalleryCarousel from "@/components/sections/GalleryCarousel";
import CtaBanner from "@/components/sections/CtaBanner";
import { JsonLd, breadcrumbSchema } from "@/lib/schema";
import { galleryItems, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Workshop Gallery",
  description:
    "Take a look inside Kamal Automobile Workshop's workshop — service bays, diagnostic equipment, paint booth, and the team behind every car repair in Ranchi.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
          { name: "Gallery", url: `${siteConfig.url}/gallery` },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Gallery", href: "/gallery" }]} />
      <PageHeader
        eyebrow="Workshop Gallery"
        title="Inside Our Ranchi Service Centre"
        description="A behind-the-scenes look at the bays, tools, and technology we use to keep your car running safely. Use the arrows or dots to browse."
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="max-w-4xl">
          <GalleryCarousel items={galleryItems} />
        </Container>
      </section>

      <CtaBanner
        title="Like What You See?"
        description="Bring your car in for a free inspection and experience the same care in person."
      />
    </>
  );
}
