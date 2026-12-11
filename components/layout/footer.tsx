import { ArrowUpRight } from "lucide-react";
import { navLinks, site } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/8 bg-[#050807]">
      <div className="container-shell py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 font-display text-sm font-semibold text-emerald-200">
                FF
              </span>
              <div>
                <p className="font-display text-base font-semibold tracking-[-0.02em] text-foreground">
                  {site.name}
                </p>
                <p className="text-sm text-muted">{site.title}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted sm:text-[15px]">
              Designing and building digital products with clarity, confidence, and care.
            </p>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-1.5 text-xs font-medium text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,0.1)]" />
              {site.availability}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Navigation
            </p>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground focus-ring rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
              Connect
            </p>
            <ul className="mt-4 space-y-3">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground focus-ring rounded-sm"
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      size={14}
                      className="text-emerald-300/70 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground focus-ring rounded-sm"
                >
                  <span>{site.email}</span>
                  <ArrowUpRight
                    size={14}
                    className="text-emerald-300/70 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/8 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="text-sm text-muted-2">
            Designed & built with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
