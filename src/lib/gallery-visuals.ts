import type { StaticImageData } from "next/image";
import {
  BatteryCharging,
  Car,
  Cog,
  Disc3,
  Droplets,
  LucideIcon,
  Siren,
  Snowflake,
  SprayCan,
  Users,
  Wrench,
} from "lucide-react";

import serviceBay from "@/assets/gallery/service-bay.svg";
import engineDiagnostics from "@/assets/gallery/engine-diagnostics.svg";
import brakeService from "@/assets/gallery/brake-service.svg";
import acService from "@/assets/gallery/ac-service.svg";
import batteryCheck from "@/assets/gallery/battery-check.svg";
import oilChangeBay from "@/assets/gallery/oil-change-bay.svg";
import paintBooth from "@/assets/gallery/paint-booth.svg";
import dentingSection from "@/assets/gallery/denting-section.svg";
import wheelAlignment from "@/assets/gallery/wheel-alignment.svg";
import toolsFlatlay from "@/assets/gallery/tools-flatlay.svg";
import customerLounge from "@/assets/gallery/customer-lounge.svg";
import breakdownVan from "@/assets/gallery/breakdown-van.svg";

type GalleryVisual = {
  icon: LucideIcon;
  gradient: string;
  image: StaticImageData;
};

export const galleryVisuals: Record<string, GalleryVisual> = {
  "service-bay": { icon: Car, gradient: "from-brand-red-600 to-ink-900", image: serviceBay },
  "engine-diagnostics": { icon: Cog, gradient: "from-brand-gold-500 to-ink-900", image: engineDiagnostics },
  "brake-service": { icon: Disc3, gradient: "from-ink-700 to-brand-red-700", image: brakeService },
  "ac-service": { icon: Snowflake, gradient: "from-brand-gold-600 to-ink-800", image: acService },
  "battery-check": { icon: BatteryCharging, gradient: "from-brand-red-500 to-ink-900", image: batteryCheck },
  "oil-change-bay": { icon: Droplets, gradient: "from-ink-800 to-brand-gold-600", image: oilChangeBay },
  "paint-booth": { icon: SprayCan, gradient: "from-brand-red-700 to-brand-gold-600", image: paintBooth },
  "denting-section": { icon: Wrench, gradient: "from-ink-700 to-brand-red-600", image: dentingSection },
  "wheel-alignment": { icon: Cog, gradient: "from-brand-gold-500 to-brand-red-700", image: wheelAlignment },
  "tools-flatlay": { icon: Wrench, gradient: "from-ink-700 to-ink-950", image: toolsFlatlay },
  "customer-lounge": { icon: Users, gradient: "from-brand-gold-600 to-ink-900", image: customerLounge },
  "breakdown-van": { icon: Siren, gradient: "from-brand-red-600 to-ink-950", image: breakdownVan },
};
