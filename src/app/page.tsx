import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import AboutSummary from "@/components/sections/AboutSummary";
import ServicesGrid from "@/components/sections/ServicesGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import BrandsWeService from "@/components/sections/BrandsWeService";
import GalleryPreview from "@/components/sections/GalleryPreview";
import Testimonials from "@/components/sections/Testimonials";
import FaqSection from "@/components/sections/FaqSection";
import ContactSection from "@/components/sections/ContactSection";
import { JsonLd, faqSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Best Car Garage in Jharkhand`,
  description:
    "Trusted car service in Ranchi for general servicing, engine repair, AC gas refill, denting-painting & 24x7 breakdown help. Serving Jamshedpur, Dhanbad, Bokaro & all of Jharkhand.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteConfig.name} | Best Car Garage in Jharkhand`,
    description:
      "Trusted car service in Ranchi with skilled mechanics, genuine parts, and honest pricing.",
    url: siteConfig.url,
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema()} />
      <Hero />
      <AboutSummary />
      <ServicesGrid />
      <WhyChooseUs />
      <BrandsWeService />
      <GalleryPreview />
      <Testimonials />
      <FaqSection />
      <ContactSection />
    </>
  );
}
