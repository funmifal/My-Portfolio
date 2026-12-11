import { about, site } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 items-start">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="About Me"
                title={about.heading}
                description="A clear mind for design. A strong hand for building."
              />

              <div className="mt-10 relative">
                <div className="absolute -inset-3 rounded-3xl bg-emerald-400/5 blur-2xl" />
                <div className="surface-card relative rounded-3xl p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-foreground">
                        {site.name}
                      </p>
                      <p className="mt-2 text-base text-emerald-200/90">
                        {site.title}
                      </p>
                    </div>
                    <div className="hidden sm:flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 font-display text-lg font-semibold text-emerald-200">
                      FF
                    </div>
                  </div>

                  <div className="mt-8 grid gap-4">
                    {about.highlights.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-start justify-between gap-6 border-b border-white/7 pb-4 last:border-b-0 last:pb-0"
                      >
                        <p className="text-sm text-muted-2">{item.label}</p>
                        <p className="text-sm font-medium text-zinc-200 text-right">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.05] p-4">
                    <p className="text-sm leading-6 text-emerald-100/85">
                      <span className="font-semibold text-emerald-200">My promise:</span>{" "}
                      thoughtful design, clean execution, and products that feel right.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="lg:pt-16">
              <div className="space-y-6">
                {about.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 32)}
                    className="text-base leading-8 text-muted sm:text-lg sm:leading-9"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  {
                    value: "Design",
                    label: "that makes products easy to love",
                  },
                  {
                    value: "Engineering",
                    label: "that brings ideas to life",
                  },
                  {
                    value: "Product",
                    label: "thinking that keeps work focused",
                  },
                ].map((item) => (
                  <div
                    key={item.value}
                    className="rounded-2xl border border-white/8 bg-white/[0.02] p-5"
                  >
                    <p className="font-display text-xl font-semibold tracking-[-0.02em] text-emerald-200">
                      {item.value}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
