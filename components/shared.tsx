import Image from "next/image";
import type { ReactNode } from "react";

export const phoneHref = "tel:20404206";
export const emailHref = "mailto:jakob@ldmontage.dk";

export function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`font-heading text-xs font-semibold uppercase tracking-widest ${
        light ? "text-white/60" : "text-accent"
      }`}
    >
      {children}
    </p>
  );
}

export function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`px-5 py-20 sm:px-6 lg:px-8 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

export function PrimaryLink({
  href,
  children,
  ariaLabel,
  className = "",
}: {
  href: string;
  children: ReactNode;
  ariaLabel: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center rounded bg-accent px-7 py-3 font-heading text-sm font-semibold text-white transition-colors hover:bg-mid focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${className}`}
    >
      {children}
    </a>
  );
}

export function OutlineLink({
  href,
  children,
  ariaLabel,
  light = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  ariaLabel: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center rounded border-2 px-7 py-3 font-heading text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
        light
          ? "border-white text-white hover:bg-white hover:text-deep focus:ring-offset-deep"
          : "border-accent text-accent hover:bg-accent hover:text-white"
      } ${className}`}
    >
      {children}
    </a>
  );
}

export function CheckList({
  items,
  columns = false,
  light = false,
}: {
  items: string[];
  columns?: boolean;
  light?: boolean;
}) {
  return (
    <ul
      className={`grid gap-3 ${columns ? "md:grid-cols-2" : ""} ${
        light ? "text-white/85" : "text-text"
      }`}
    >
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success text-white"
          >
            <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none">
              <path
                d="M4.5 10.3 8.2 14 15.5 6"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ImageFrame({
  src,
  alt,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-lg bg-mid shadow-md ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-deep to-mid" />
      <Image
        src={src}
        alt={alt}
        width={900}
        height={640}
        priority={priority}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="relative h-full min-h-[320px] w-full object-cover"
      />
    </div>
  );
}
