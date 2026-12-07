"use client";

import Link from "next/link";
import { useRef, useState } from "react";

import { visibleServices, offices, site } from "@/content";
import { Hover } from "@/components/animation/springs/hover";
import { HoverArrow } from "@/components/ui/hover-arrow";
import { MailIcon, TrendingUpIcon } from "@/components/ui/icons";

import { Logo } from "./logo";

const SPRING = { tension: 320, friction: 24 };
const HEADING = "mb-3 text-kicker uppercase tracking-wider text-brand-glow";

const COMPANY = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
] as const;

/** LinkedIn glyph — decorative, inherits `currentColor`. */
const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.64h.05c.53-.95 1.82-1.95 3.75-1.95 4 0 4.75 2.5 4.75 5.76V21h-4v-5.78c0-1.38-.03-3.15-1.96-3.15-1.96 0-2.26 1.5-2.26 3.05V21H9z" />
  </svg>
);

/** Up-arrow glyph for the back-to-top button. */
const UpArrowIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 19V5M5 12l7-7 7 7" />
  </svg>
);

/** Copy glyph for one-click email & address copy. */
const CopyIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
  </svg>
);

/** Check glyph shown briefly after copying. */
const CheckIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

/** Spring-animated footer navigation link with Option A's crimson dot reveal. */
const FooterLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  const linkRef = useRef<HTMLAnchorElement>(null);
  return (
    <Link
      ref={linkRef}
      href={href}
      className="group relative inline-flex items-center rounded-md text-sm leading-snug text-muted transition-colors duration-200 hover:text-fg"
    >
      <Hover
        tag="span"
        trigger={linkRef}
        from={{ opacity: 0, scale: 0.4 }}
        to={{ opacity: 1, scale: 1 }}
        config={SPRING}
        suppressHydrationWarning
        className="pointer-events-none absolute left-0 size-1.5 rounded-full bg-brand-glow"
      />
      <Hover
        tag="span"
        trigger={linkRef}
        from={{ x: 0 }}
        to={{ x: 12 }}
        config={SPRING}
        suppressHydrationWarning
      >
        {children}
      </Hover>
    </Link>
  );
};

export const SiteFooter = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedAddr, setCopiedAddr] = useState(false);
  const portalRef = useRef<HTMLAnchorElement>(null);
  const topBtnRef = useRef<HTMLButtonElement>(null);

  const active = offices[selectedIdx] ?? offices[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${active.country} — ${active.address}`);
      setCopiedAddr(true);
      window.setTimeout(() => setCopiedAddr(false), 2000);
    } catch {
      /* noop */
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg px-gutter pb-7 pt-9">
      {/* Subtle crimson glow along the top edge (Option A palette) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--brand)_14%,transparent),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-page">
        {/* Top Editorial Strip */}
        <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:pb-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Logo />
            <span className="hidden h-4 w-px bg-line-strong sm:inline-block" aria-hidden="true" />
            <span className="font-display text-sm font-semibold tracking-title text-gradient-brand">
              {site.tagline}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-line bg-surface-glass px-3 py-1.5 text-xs text-fg transition-colors duration-200 hover:border-line-strong hover:bg-surface-glass-hover"
              aria-label={`Copy email address ${site.email}`}
            >
              <MailIcon className="size-3.5 shrink-0 text-brand-glow" />
              <span className="truncate">{copiedEmail ? "Copied!" : site.email}</span>
              {copiedEmail ? (
                <CheckIcon className="size-3 shrink-0 text-brand-glow" />
              ) : (
                <CopyIcon className="size-3 shrink-0 text-muted" />
              )}
            </button>

            <a
              ref={portalRef}
              href={site.portal}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line-strong bg-surface-glass px-3.5 py-1.5 text-button font-medium text-fg transition-colors duration-200 hover:bg-surface-glass-hover"
            >
              Client portal
              <span className="grid size-5 place-items-center rounded-full border border-current">
                <HoverArrow className="size-2.5" trigger={portalRef} />
              </span>
            </a>

            <Hover
              tag="span"
              from={{ y: 0 }}
              to={{ y: -2 }}
              config={SPRING}
              suppressHydrationWarning
              className="inline-flex shrink-0"
            >
              <a
                href={site.linkedin}
                aria-label="EcommerceSteem on LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-surface-glass text-muted transition-colors duration-200 hover:border-line-strong hover:bg-surface-glass-hover hover:text-fg"
              >
                <LinkedInIcon className="size-4" />
              </a>
            </Hover>
          </div>
        </div>

        {/* Middle Responsive Grid: 2-col Services+Company on mobile, 2x2 on tablet, 12-col on desktop */}
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-12 lg:gap-x-6 xl:gap-x-8">
          <div className="col-span-1 min-w-0 lg:col-span-3">
            <h2 className={HEADING}>Services</h2>
            <ul className="flex flex-col gap-2">
              {visibleServices.map((s) => (
                <li key={s.slug}>
                  <FooterLink href={`/services/${s.slug}`}>{s.name}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 min-w-0 lg:col-span-2">
            <h2 className={HEADING}>Company</h2>
            <ul className="flex flex-col gap-2">
              {COMPANY.map((c) => (
                <li key={c.href}>
                  <FooterLink href={c.href}>{c.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 min-w-0 md:col-span-1 lg:col-span-3">
            <h2 className={HEADING}>Direct</h2>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex max-w-full items-center gap-2 text-muted transition-colors duration-200 hover:text-fg"
                >
                  <MailIcon className="size-4 shrink-0 text-brand-glow" />
                  <span className="truncate">{site.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2 text-muted transition-colors duration-200 hover:text-fg"
                >
                  <TrendingUpIcon className="size-4 shrink-0 text-brand-glow" />
                  {site.phone}
                </a>
              </li>
              <li className="text-xs text-muted">{site.hours}</li>
            </ul>
          </div>

          {/* Interactive Global Offices with Option A colors */}
          <div className="col-span-2 min-w-0 md:col-span-1 lg:col-span-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-kicker uppercase tracking-wider text-brand-glow">
                Global Offices
              </h2>
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex shrink-0 items-center gap-1 text-xs text-muted transition-colors duration-200 hover:text-fg"
              >
                {copiedAddr ? (
                  <>
                    <CheckIcon className="size-3 text-brand-glow" />
                    <span className="text-brand-glow">Address copied</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="size-3" />
                    <span>Copy address</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-3 sm:p-3.5">
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2" role="tablist" aria-label="Select office">
                {offices.map((o, i) => {
                  const isSelected = i === selectedIdx;
                  return (
                    <button
                      key={o.countryCode}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => {
                        setSelectedIdx(i);
                        setCopiedAddr(false);
                      }}
                      className={`min-w-0 rounded-xl border px-2 py-2 text-left transition-colors duration-200 sm:px-2.5 xl:px-3 ${
                        isSelected
                          ? "border-brand-glow/40 bg-brand-strong text-fg"
                          : "border-line bg-surface-glass text-muted hover:border-line-strong hover:text-fg"
                      }`}
                    >
                      <span
                        className={`block text-xs font-semibold ${
                          isSelected ? "text-fg" : "text-brand-glow"
                        }`}
                      >
                        {o.countryCode}
                      </span>
                      <span className="block truncate text-xs">{o.country}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-col gap-1 border-t border-line pt-2.5 text-xs sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-2">
                <address className="not-italic text-muted">{active.address}</address>
                {active.phone && (
                  <a
                    href={`tel:${active.phone.replace(/[^+\d]/g, "")}`}
                    className="w-fit shrink-0 font-medium text-fg/85 transition-colors duration-200 hover:text-brand-glow"
                  >
                    {active.phone}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-6 flex flex-col gap-2 border-t border-line pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
            <p>
              © {new Date().getFullYear()} EcommerceSteem · Sister company:{" "}
              {site.parentCompany.name}, {site.parentCompany.address}
            </p>
            <button
              ref={topBtnRef}
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-glass px-3 py-1 text-xs font-medium text-muted transition-colors duration-200 hover:border-line-strong hover:bg-surface-glass-hover hover:text-fg"
            >
              <span>Back to top</span>
              <Hover
                tag="span"
                trigger={topBtnRef}
                from={{ y: 0 }}
                to={{ y: -2 }}
                config={SPRING}
                suppressHydrationWarning
                className="inline-flex"
              >
                <UpArrowIcon className="size-3 text-brand-glow" />
              </Hover>
            </button>
          </div>
          <p className="max-w-title text-xs leading-relaxed text-muted/75">{site.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
};
