import { Briefcase } from "lucide-react";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";

export function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 items-start">
          <Reveal>
            <div>
              <SectionHeading
                eyebrow="Experience"
                title="Experience built through real product work."
                description="A hands-on approach to product design and frontend engineering, focused on building clear and useful digital products."
              />
            </div>
          </Reveal>

          <div className="relative">
            <div className="absolute left-[1.1rem] top-2 bottom-2 w-px bg-gradient-to-b from-emerald-400/40 via-white/10 to-transparent" aria-hidden="true" />
            <div className="space-y-6">
              {experience.map((item, index) => (
                <Reveal key={`${item.role}-${item.company}`} delay={index * 0.08}>
                  <article className="relative pl-12">
                    <div className="absolute left-0 top-6 flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/25 bg-[#0b1412] text-emerald-200 shadow-[0_0_0_4px_rgba(7,11,10,1)]">
                      <Briefcase size={16} />
                    </div>

                    <div className="surface-card rounded-3xl p-6 sm:p-7">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
                            {item.role}
                          </h3>
                          <p className="mt-2 text-sm font-medium text-emerald-200/90">
                            {item.company}
                          </p>
                        </div>
                        <Badge className="self-start whitespace-nowrap">{item.period}</Badge>
                      </div>

                      <p className="mt-5 text-base leading-7 text-muted">
                        {item.summary}
                      </p>

                      <ul className="mt-5 space-y-3">
                        {item.points.map((point) => (
                          <li key={point} className="flex gap-3 text-sm leading-7 text-muted">
                            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
