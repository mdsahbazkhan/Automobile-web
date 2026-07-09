import Link from "next/link";
import { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline-light" | "ghost";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: ReactNode;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-red-600 text-white hover:bg-brand-red-700 focus-visible:outline-white",
  secondary:
    "bg-brand-gold-500 text-ink-950 hover:bg-brand-gold-600 focus-visible:outline-white",
  "outline-light":
    "border-2 border-white/70 text-white hover:bg-white hover:text-ink-900",
  ghost: "bg-ink-100 text-ink-900 hover:bg-ink-200",
};

export default function Button({
  href,
  children,
  variant = "primary",
  icon,
  className = "",
  ...rest
}: ButtonProps) {
  const isExternal = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold shadow-sm transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 ${variantClasses[variant]} ${className}`;

  if (isExternal) {
    return (
      <a href={href} className={classes} {...rest}>
        {icon}
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {icon}
      {children}
    </Link>
  );
}
