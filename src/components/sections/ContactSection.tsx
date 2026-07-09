import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/sections/ContactForm";
import ContactInfo from "@/components/sections/ContactInfo";
import ContactMap from "@/components/sections/ContactMap";

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Get In Touch"
          title="Book a Free Inspection Today"
          description="Reach out by phone, WhatsApp, or the form below — our Ranchi team responds fast."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-8">
            <ContactInfo />
            <ContactMap />
          </div>
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
