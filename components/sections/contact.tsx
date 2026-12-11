import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react";
import { site } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 items-start">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="Contact"
                title="Let’s build something people will love."
                description="Have a product idea, a role, or a collaboration in mind? I’d love to hear about it. Let’s create something clear, useful, and beautiful."
              />

              <div className="mt-10 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-200">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Email</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="mt-1 inline-block text-sm text-muted hover:text-emerald-200 transition-colors focus-ring rounded-sm"
                    >
                      {site.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-200">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Location</p>
                    <p className="mt-1 text-sm text-muted">{site.location}</p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  Find me online
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {site.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-200 transition-all duration-200 hover:border-emerald-400/25 hover:bg-emerald-400/[0.06] hover:text-foreground focus-ring"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight
                        size={14}
                        className="text-emerald-300/70 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="surface-card glow-emerald relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl" />
              <div className="relative">
                <p className="section-kicker">
                  <span className="section-kicker-line" aria-hidden="true" />
                  Start a conversation
                </p>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
                  Ready when you are.
                </h3>
                <p className="mt-4 text-base leading-7 text-muted">
                  The quickest way to reach me is by email. Share a bit about what
                  you&apos;re building, and I&apos;ll get back to you.
                </p>

                <div className="mt-8 space-y-4 rounded-2xl border border-white/8 bg-black/20 p-5">
                  <div className="flex items-center justify-between gap-4 border-b border-white/7 pb-4">
                    <span className="text-sm text-muted">Preferred contact</span>
                    <span className="text-sm font-medium text-zinc-200">Email</span>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-white/7 pb-4">
                    <span className="text-sm text-muted">Availability</span>
                    <span className="text-sm font-medium text-emerald-200">
                      {site.availability}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-muted">Response goal</span>
                    <span className="text-sm font-medium text-zinc-200">
                      As soon as possible
                    </span>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink
                    href={`mailto:${site.email}?subject=${encodeURIComponent("Hello Funmilayo — Let's connect")}`}
                    size="lg"
                    variant="primary"
                    className="group w-full sm:w-auto"
                  >
                    <Send size={16} />
                    <span>Send an email</span>
                  </ButtonLink>
                  <ButtonLink
                    href="#projects"
                    size="lg"
                    variant="secondary"
                    className="w-full sm:w-auto"
                  >
                    See my work
                  </ButtonLink>
                </div>


              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
