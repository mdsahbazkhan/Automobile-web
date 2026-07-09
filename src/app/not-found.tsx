import Link from "next/link";
import { Home, Phone } from "lucide-react";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export default function NotFound() {
  return (
    <section className="bg-ink-950 py-28 sm:py-36">
      <Container className="max-w-xl text-center">
        <p className="font-heading text-6xl font-extrabold text-brand-red-500">404</p>
        <h1 className="mt-4 font-heading text-2xl font-bold text-white sm:text-3xl">
          Looks like this page took a wrong turn
        </h1>
        <p className="mt-4 text-base text-ink-200">
          The page you&apos;re looking for doesn&apos;t exist. Head back home
          or get in touch with our Ranchi team for car service enquiries.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-brand-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-red-700"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <a
            href={`tel:${siteConfig.phoneE164}`}
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-ink-900"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Us
          </a>
        </div>
      </Container>
    </section>
  );
}
