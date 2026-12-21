import Link from "next/link";
import {Mail, Globe } from "lucide-react";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/rec", label: "LOR Request" },
  { href: "/market", label: "Store Signups" },
  { href: "/resources", label: "Resources" },
] as const;

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/** Partner logos — files live in /public/partners. Add more here. */
const PARTNERS = [
  { name: "Muscular Dystrophy Association", src: "/partners/mda.png", maxH: "max-h-9" },
  { name: "Dr Pepper", src: "/partners/dr-pepper.png", maxH: "max-h-12" },
] as const;

/** Social placeholders — swap the `href="#"` values when accounts are ready. */
const SOCIALS = [
  { href: "#", label: "Instagram", icon: InstagramIcon },
  { href: "#", label: "Email", icon: Mail },
  { href: "#", label: "Website", icon: Globe },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20">
      <div className="border-t border-border bg-surface-1">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
            {/* Brand column */}
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/ihs-knight.png"
                  alt="IHS DECA"
                  className="h-10 w-auto"
                />
                <span className="font-display text-2xl font-extrabold leading-none">
                  IHS DECA
                </span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Independence High School&apos;s DECA chapter in Frisco, Texas.
                Preparing students for careers in marketing, finance,
                hospitality, and management.
              </p>

              {/* Social links */}
              <div className="mt-5 flex items-center gap-2">
                {SOCIALS.map(({ href, label, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Partners */}
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                Our Partners
              </h3>
              <div className="mt-4 flex flex-col gap-3">
                {PARTNERS.map((p) => (
                  <div
                    key={p.name}
                    className="flex h-16 items-center justify-center rounded-md bg-white px-4"
                  >
                    <img
                      src={p.src}
                      alt={p.name}
                      className={`${p.maxH} w-auto object-contain`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright bar */}
          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
            <p>© {year} Independence High School DECA. All rights reserved.</p>
            <p>@ihsknightsdeca on Instagram</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
