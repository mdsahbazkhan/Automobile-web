import type { ReactElement } from "react";

type LogoProps = { className?: string };

const wrapperProps = { viewBox: "0 0 48 48", xmlns: "http://www.w3.org/2000/svg" } as const;

export function MarutiSuzukiLogo({ className = "h-10 w-10" }: LogoProps) {
  return (
    <svg {...wrapperProps} className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#e4002b" />
      <path
        d="M16 30c1.5 2.5 5 4 8.5 4 5 0 8.5-2.2 8.5-5.6 0-3-2.6-4.3-7-5.1-3.3-.6-4.4-1.1-4.4-2.2 0-1 1.2-1.7 3-1.7 2 0 3.6.7 4.8 2.1l3.2-2.8C31 16.3 28 15 24.6 15c-4.7 0-8 2.4-8 5.7 0 3.2 2.4 4.4 6.6 5.2 3.5.7 4.7 1.1 4.7 2.3 0 1.2-1.4 1.9-3.4 1.9-2.3 0-4.3-.9-5.6-2.6L16 30Z"
        fill="#fff"
      />
    </svg>
  );
}

export function HyundaiLogo({ className = "h-10 w-10" }: LogoProps) {
  return (
    <svg {...wrapperProps} className={className} aria-hidden="true">
      <ellipse cx="24" cy="24" rx="22" ry="15" fill="none" stroke="#00287a" strokeWidth="3" />
      <path
        d="M13 30 24 15l11 15"
        fill="none"
        stroke="#00287a"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="rotate(-6 24 24)"
      />
    </svg>
  );
}

export function TataMotorsLogo({ className = "h-10 w-10" }: LogoProps) {
  return (
    <svg {...wrapperProps} className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#0f3f8c" />
      <path
        d="M14 18h20M24 18v14"
        stroke="#fff"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M32 18c4 1.5 5 5.5 3 9"
        stroke="#fff"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function MahindraLogo({ className = "h-10 w-10" }: LogoProps) {
  return (
    <svg {...wrapperProps} className={className} aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="8" fill="#e30613" />
      <path
        d="M10 32c3-10 7-16 14-16s11 6 14 16"
        fill="none"
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HondaLogo({ className = "h-10 w-10" }: LogoProps) {
  return (
    <svg {...wrapperProps} className={className} aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="8" fill="#e6001f" />
      <path d="M15 13v22M33 13v22M15 24h18" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function ToyotaLogo({ className = "h-10 w-10" }: LogoProps) {
  return (
    <svg {...wrapperProps} className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#eb0a1e" />
      <ellipse cx="24" cy="24" rx="16" ry="7" fill="none" stroke="#fff" strokeWidth="2.6" />
      <ellipse cx="24" cy="24" rx="6.5" ry="15" fill="none" stroke="#fff" strokeWidth="2.6" />
    </svg>
  );
}

export function KiaLogo({ className = "h-10 w-10" }: LogoProps) {
  return (
    <svg {...wrapperProps} className={className} aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="8" fill="#05141f" />
      <text
        x="24"
        y="30"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontWeight="700"
        fontSize="16"
        fill="#fff"
      >
        KIA
      </text>
    </svg>
  );
}

export function MgLogo({ className = "h-10 w-10" }: LogoProps) {
  return (
    <svg {...wrapperProps} className={className} aria-hidden="true">
      <path
        d="M24 3 41 12v20L24 45 7 32V12Z"
        fill="#e4002b"
      />
      <text
        x="24"
        y="29"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontWeight="700"
        fontSize="14"
        fill="#fff"
      >
        MG
      </text>
    </svg>
  );
}

export function RenaultLogo({ className = "h-10 w-10" }: LogoProps) {
  return (
    <svg {...wrapperProps} className={className} aria-hidden="true">
      <path
        d="M24 4 42 24 24 44 6 24Z"
        fill="none"
        stroke="#111"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M24 4 24 44" stroke="#111" strokeWidth="1.6" opacity="0.35" />
    </svg>
  );
}

export function NissanLogo({ className = "h-10 w-10" }: LogoProps) {
  return (
    <svg {...wrapperProps} className={className} aria-hidden="true">
      <rect x="4" y="17" width="40" height="14" fill="#c3002f" />
      <circle cx="24" cy="24" r="22" fill="none" stroke="#111" strokeWidth="2.4" />
      <text
        x="24"
        y="28"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontWeight="700"
        fontSize="9"
        fill="#fff"
        letterSpacing="1"
      >
        NISSAN
      </text>
    </svg>
  );
}

export const brandLogos: Record<string, (props: LogoProps) => ReactElement> = {
  "Maruti Suzuki": MarutiSuzukiLogo,
  Hyundai: HyundaiLogo,
  "Tata Motors": TataMotorsLogo,
  Mahindra: MahindraLogo,
  Honda: HondaLogo,
  Toyota: ToyotaLogo,
  Kia: KiaLogo,
  MG: MgLogo,
  Renault: RenaultLogo,
  Nissan: NissanLogo,
};
