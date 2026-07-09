"use client";

import { FormEvent, useState } from "react";
import { MessageCircle } from "lucide-react";
import { services, siteConfig } from "@/lib/site-config";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("name");
    const phone = data.get("phone");
    const service = data.get("service");
    const message = data.get("message");

    const text = [
      `Hi ${siteConfig.name}, I'd like to book a car service.`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      service ? `Service needed: ${service}` : null,
      message ? `Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
    form.reset();
  };

  return (
    <form
      id="book-form"
      onSubmit={handleSubmit}
      className="scroll-mt-24 space-y-5 rounded-2xl border border-ink-100 bg-white p-6 shadow-sm sm:p-8"
      aria-describedby={sent ? "form-success" : undefined}
    >
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-ink-900">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="mt-1.5 w-full rounded-lg border border-ink-200 px-4 py-2.5 text-sm text-ink-900 outline-none transition-colors focus:border-brand-gold-500 focus:ring-2 focus:ring-brand-gold-500/25"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-ink-900">
          Phone Number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          minLength={10}
          className="mt-1.5 w-full rounded-lg border border-ink-200 px-4 py-2.5 text-sm text-ink-900 outline-none transition-colors focus:border-brand-gold-500 focus:ring-2 focus:ring-brand-gold-500/25"
          placeholder="+91 98XXXXXXXX"
        />
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-medium text-ink-900">
          Service Needed
        </label>
        <select
          id="service"
          name="service"
          className="mt-1.5 w-full rounded-lg border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-900 outline-none transition-colors focus:border-brand-gold-500 focus:ring-2 focus:ring-brand-gold-500/25"
          defaultValue=""
        >
          <option value="" disabled>
            Select a service
          </option>
          {services.map((service) => (
            <option key={service.slug} value={service.title}>
              {service.title}
            </option>
          ))}
          <option value="Other">Other / Not sure</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-ink-900">
          Message (optional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="mt-1.5 w-full rounded-lg border border-ink-200 px-4 py-2.5 text-sm text-ink-900 outline-none transition-colors focus:border-brand-gold-500 focus:ring-2 focus:ring-brand-gold-500/25"
          placeholder="Tell us about the issue or preferred date/time"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-red-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-700"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        Send via WhatsApp
      </button>

      <p className="text-center text-xs text-ink-400">
        Submitting opens WhatsApp with your details pre-filled so our team can
        respond quickly. Prefer a call? Reach us at{" "}
        <a href={`tel:${siteConfig.phoneE164}`} className="font-medium text-brand-gold-700">
          {siteConfig.phoneDisplay}
        </a>
        .
      </p>

      {sent ? (
        <p
          id="form-success"
          role="status"
          className="rounded-lg bg-green-50 px-4 py-2.5 text-center text-sm font-medium text-green-700"
        >
          WhatsApp opened in a new tab — send the pre-filled message to complete your request.
        </p>
      ) : null}
    </form>
  );
}
