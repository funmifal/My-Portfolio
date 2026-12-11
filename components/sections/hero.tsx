import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import { site } from "@/data/portfolio";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

const pillars = ["Product Thinking", "Design Clarity", "Solid Engineering"];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-10"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-10%] left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-emerald-500/14 blur-3xl sm:h-[46rem] sm:w-[46rem]" />
        <div className="absolute top-24 right-[-6rem] h-[22rem] w-[22rem] rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute bottom-0 left-[-8rem] h-[18rem] w-[18rem] rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />
      </div>

      <div className="container-shell">
        <div className="grid items-end gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div className="max-w-3xl">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-4 py-2 text-sm text-emerald-100/90 shadow-[0_0_0_1px_rgba(52,211,153,0.06)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="font-medium tracking-[-0.01em]">
                  {site.availability}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="mt-8 text-sm font-semibold tracking-[0.2em] uppercase text-zinc-400">
                {site.name}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="mt-4 font-display text-5xl font-semibold tracking-[-0.045em] text-balance text-foreground sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
                <span className="block">Product Engineer</span>
                <span className="block text-zinc-300">
                  &amp; <span className="text-emerald-300">Product Designer.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
                {site.intro}
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <ButtonLink href="#contact" size="lg" variant="primary" className="group">
                  <span>Let&apos;s build something great</span>
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </ButtonLink>
                <ButtonLink href="#projects" size="lg" variant="secondary">
                  View my work
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
                {pillars.map((pillar, index) => (
                  <span key={pillar} className="inline-flex items-center gap-x-5 gap-y-3">
                    <span className="tracking-[-0.01em]">{pillar}</span>
                    {index < pillars.length - 1 ? (
                      <span className="hidden h-1 w-1 rounded-full bg-emerald-400/70 sm:inline-block" />
                    ) : null}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.18} className="lg:justify-self-end w-full max-w-xl">
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-b from-emerald-400/10 to-transparent blur-2xl" />
              <div className="surface-card glow-emerald relative overflow-hidden rounded-[2rem] p-6 sm:p-8">
                <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-emerald-400/10 blur-3xl" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <p className="section-kicker">
                      <span className="section-kicker-line" aria-hidden="true" />
                      The Approach
                    </p>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-200">
                      <Sparkles size={18} />
                    </span>
                  </div>

                  <p className="mt-6 font-display text-2xl leading-tight tracking-[-0.03em] text-foreground sm:text-3xl">
                    I build products that feel as good as they look.
                  </p>
                  <p className="mt-4 text-base leading-7 text-muted">
                    From idea to interface, I combine sharp design thinking with
                    dependable engineering to create experiences that stand out.
                  </p>

                  <div className="mt-8 space-y-4">
                    {[
                      {
                        title: "Design with purpose",
                        text: "Every screen has a job to do.",
                      },
                      {
                        title: "Build with precision",
                        text: "Clean, responsive, and made to last.",
                      },
                      {
                        title: "Focus on people",
                        text: "Real products for real needs.",
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="flex gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4"
                      >
                        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            {item.title}
                          </p>
                          <p className="mt-1 text-sm leading-6 text-muted">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/8 pt-5">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-2">
                        Based
                      </p>
                      <p className="mt-1 text-sm text-zinc-200">{site.location}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs uppercase tracking-[0.18em] text-muted-2">
                        Focus
                      </p>
                      <p className="mt-1 text-sm text-zinc-200">
                        Web Products & Interfaces
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <div className="mt-14 flex items-center gap-4 text-sm text-muted">
            <a
              href="#about"
              className="group inline-flex items-center gap-3 focus-ring rounded-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-emerald-200 transition-transform duration-200 group-hover:translate-y-1">
                <ArrowDown size={16} />
              </span>
              <span className="tracking-[-0.01em]">Scroll to explore</span>
            </a>
            <div className="hidden h-px flex-1 bg-gradient-to-r from-white/10 to-transparent sm:block" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
