import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function ContactInfo() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi Kamal Automobile Workshop, I'd like to know more about your services."
  )}`;

  return (
    <dl className="space-y-6">
      <div className="flex gap-4">
        <dt>
          <MapPin className="h-6 w-6 text-brand-red-600" aria-hidden="true" />
          <span className="sr-only">Address</span>
        </dt>
        <dd className="text-sm leading-relaxed text-ink-700">
          {siteConfig.address.line1}, {siteConfig.address.line2}
          <br />
          {siteConfig.address.city}, {siteConfig.address.state}{" "}
          {siteConfig.address.postalCode}, India
        </dd>
      </div>

      <div className="flex gap-4">
        <dt>
          <Phone className="h-6 w-6 text-brand-red-600" aria-hidden="true" />
          <span className="sr-only">Phone</span>
        </dt>
        <dd className="text-sm text-ink-700">
          <a href={`tel:${siteConfig.phoneE164}`} className="font-medium hover:text-brand-red-600">
            {siteConfig.phoneDisplay}
          </a>
        </dd>
      </div>

      <div className="flex gap-4">
        <dt>
          <MessageCircle className="h-6 w-6 text-brand-red-600" aria-hidden="true" />
          <span className="sr-only">WhatsApp</span>
        </dt>
        <dd className="text-sm text-ink-700">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium hover:text-brand-red-600"
          >
            Chat on WhatsApp
          </a>
        </dd>
      </div>

      <div className="flex gap-4">
        <dt>
          <Clock className="h-6 w-6 text-brand-red-600" aria-hidden="true" />
          <span className="sr-only">Business hours</span>
        </dt>
        <dd className="text-sm text-ink-700">
          <ul className="space-y-1">
            {siteConfig.hours.map((h) => (
              <li key={h.day}>
                <span className="font-medium">{h.day}:</span> {h.time}
              </li>
            ))}
          </ul>
          <p className="mt-1 text-xs text-brand-red-600">{siteConfig.emergencyNote}</p>
        </dd>
      </div>
    </dl>
  );
}
