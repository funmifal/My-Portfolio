"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  const handleNavClick = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="container-shell">
        <div
          className={cn(
            "flex items-center justify-between gap-4 rounded-2xl border px-4 sm:px-5 transition-all duration-300",
            scrolled
              ? "nav-blur border-white/10 py-3 shadow-[0_6px_20px_rgba(0,0,0,0.18)]"
              : "border-transparent bg-transparent py-2"
          )}
        >
          <a
            href="#top"
            className="group inline-flex items-center gap-3 focus-ring rounded-md"
            aria-label="Go to top"
            onClick={handleNavClick}
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 font-display text-sm font-semibold text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.1)]">
              FF
            </span>
            <span className="hidden sm:block">
              <span className="block font-display text-sm font-semibold tracking-[-0.02em] text-foreground">
                {site.name}
              </span>
              <span className="block text-[11px] text-muted">Product Portfolio</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="focus-ring rounded-full px-3.5 py-2 text-sm text-muted transition-colors duration-200 hover:text-foreground hover:bg-white/[0.04]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <ButtonLink href="#contact" size="md" variant="primary">
              Let&apos;s talk
            </ButtonLink>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-foreground focus-ring"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <div
          id="mobile-nav"
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300 ease-out",
            open ? "max-h-[28rem] opacity-100 mt-3" : "max-h-0 opacity-0"
          )}
        >
          <div className="surface-card rounded-2xl p-3">
            <nav className="flex flex-col" aria-label="Mobile">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="rounded-xl px-4 py-3 text-sm text-muted transition-colors hover:bg-white/[0.04] hover:text-foreground focus-ring"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 px-1 pb-1">
                <ButtonLink
                  href="#contact"
                  size="md"
                  variant="primary"
                  className="w-full"
                  onClick={handleNavClick}
                >
                  Let&apos;s talk
                </ButtonLink>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
