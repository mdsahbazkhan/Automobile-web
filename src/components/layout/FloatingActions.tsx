import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function FloatingActions() {
  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hi Kamal Automobile Workshop, I'd like to book a car service."
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <a
        href={`tel:${siteConfig.phoneE164}`}
        aria-label={`Call ${siteConfig.name} now at ${siteConfig.phoneDisplay}`}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-ink-900 text-brand-gold-400 shadow-lg shadow-ink-950/40 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ink-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <Phone className="h-6 w-6" aria-hidden="true" />
      </a>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M16.004 3C9.06 3 3.43 8.63 3.43 15.573c0 2.286.61 4.494 1.77 6.437L3 29l7.17-2.147a12.53 12.53 0 0 0 5.834 1.487h.005c6.943 0 12.573-5.63 12.573-12.573C28.582 8.824 22.947 3 16.004 3Zm0 22.87h-.004a10.4 10.4 0 0 1-5.3-1.452l-.38-.226-3.955 1.186 1.207-3.855-.248-.396a10.35 10.35 0 0 1-1.598-5.554c0-5.735 4.667-10.402 10.283-10.402 2.747 0 5.328 1.07 7.27 3.014a10.22 10.22 0 0 1 3.012 7.276c0 5.735-4.667 10.409-10.287 10.409Zm5.647-7.703c-.31-.155-1.832-.904-2.116-1.008-.284-.103-.49-.155-.696.155-.207.31-.799 1.008-.98 1.216-.18.207-.361.233-.67.078-.31-.155-1.31-.483-2.495-1.54-.923-.823-1.546-1.84-1.727-2.15-.18-.31-.02-.478.136-.632.14-.14.31-.362.464-.543.155-.18.207-.31.31-.517.103-.207.052-.388-.026-.543-.078-.155-.696-1.68-.954-2.301-.251-.605-.507-.523-.696-.533l-.593-.01c-.207 0-.543.078-.827.388-.284.31-1.083 1.06-1.083 2.584 0 1.524 1.109 2.997 1.264 3.204.155.207 2.183 3.334 5.29 4.675.739.319 1.316.51 1.766.652.742.236 1.417.203 1.95.123.595-.089 1.832-.749 2.09-1.472.258-.723.258-1.343.18-1.472-.077-.13-.283-.207-.593-.362Z" />
        </svg>
      </a>
    </div>
  );
}
