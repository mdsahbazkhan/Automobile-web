import { Check } from "lucide-react";
import { iconMap } from "@/lib/icon-map";
import type { Service } from "@/lib/site-config";

export default function ServiceCard({
  service,
  showBullets = false,
}: {
  service: Service;
  showBullets?: boolean;
}) {
  const Icon = iconMap[service.icon];

  return (
    <article
      id={service.slug}
      className="group flex h-full scroll-mt-24 flex-col rounded-2xl border border-ink-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-red-100 hover:shadow-xl"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-ink-950 text-white transition-colors duration-300 group-hover:bg-brand-red-600">
        {Icon ? <Icon className="h-7 w-7" aria-hidden="true" /> : null}
      </div>
      <h3 className="mt-5 font-heading text-lg font-semibold text-ink-900">
        {service.title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
        {service.shortDescription}
      </p>
      {showBullets ? (
        <ul className="mt-5 space-y-2 border-t border-ink-100 pt-5 text-sm text-ink-600">
          {service.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold-700" aria-hidden="true" />
              {bullet}
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
