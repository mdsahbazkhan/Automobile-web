import { siteConfig } from "@/lib/site-config";

export default function ContactMap() {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink-100 shadow-sm">
      <iframe
        title={`Map showing the location of ${siteConfig.name} in Ranchi, Jharkhand`}
        src={siteConfig.mapsEmbedSrc}
        width="100%"
        height="320"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
