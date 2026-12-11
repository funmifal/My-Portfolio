import { ArrowRight, CheckCircle2 } from "lucide-react";
import { caseStudies } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";

export function CaseStudies() {
  return (
    <section id="case-studies" className="section-padding relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container-shell">
        <Reveal>
          <div className="max-w-3xl">
            <SectionHeading
              eyebrow="Case Studies"
              title="The thinking behind the product."
              description="A closer look at the problem, the approach, and the product decisions behind each project. Clear, practical, and grounded in the work."
            />
          </div>
        </Reveal>

        <div className="mt-12 space-y-6">
          {caseStudies.map((study, index) => (
            <Reveal key={study.slug} delay={index * 0.06}>
              <article
                id={`case-study-${study.slug}`}
                className="surface-card scroll-mt-28 overflow-hidden rounded-3xl"
              >
                <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
                  <div className="border-b border-white/8 p-5 sm:p-7 lg:border-b-0 lg:border-r lg:p-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10 font-display text-sm font-semibold text-emerald-200">
                        0{index + 1}
                      </span>
                      <Badge tone="accent">{study.project}</Badge>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.03em] text-balance text-foreground sm:text-3xl">
                      {study.title}
                    </h3>
                    <p className="mt-4 text-base leading-7 text-muted">
                      {study.summary}
                    </p>

                    <div className="mt-8 rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                        The problem
                      </p>
                      <p className="mt-3 text-sm leading-7 text-muted sm:text-[15px]">
                        {study.problem}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 sm:p-7 lg:p-8">
                    <div className="grid gap-8 md:grid-cols-2">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                          The approach
                        </p>
                        <ul className="mt-4 space-y-4">
                          {study.approach.map((item) => (
                            <li key={item} className="flex gap-3">
                              <CheckCircle2
                                size={18}
                                className="mt-0.5 shrink-0 text-emerald-300"
                              />
                              <span className="text-sm leading-7 text-muted sm:text-[15px]">
                                {item}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                            My contribution
                          </p>
                          <p className="mt-4 text-sm leading-7 text-muted sm:text-[15px]">
                            {study.contribution}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                            Technologies
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {study.technologies.map((tech) => (
                              <Badge key={tech}>{tech}</Badge>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                            Outcome
                          </p>
                          <p className="mt-4 text-sm leading-7 text-muted sm:text-[15px]">
                            {study.outcome}
                          </p>
                        </div>

                        {study.note ? (
                          <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.05] p-4">
                            <div className="flex items-start gap-3">
                              <ArrowRight
                                size={16}
                                className="mt-1 shrink-0 text-emerald-300"
                              />
                              <p className="text-sm leading-6 text-emerald-100/80">
                                {study.note}
                              </p>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
