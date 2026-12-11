import { ArrowUpRight, FolderKanban } from "lucide-react";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";

export function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container-shell">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Featured Projects"
              title="Selected work with real purpose."
              description="A closer look at the products I’ve shaped across design and engineering. Each project solves a real problem with a clear, user-focused approach."
            />
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-muted">
              <FolderKanban size={16} className="text-emerald-300" />
              <span>{projects.length} featured projects</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal
              key={project.slug}
              delay={index * 0.08}
              className={
                index === projects.length - 1 && projects.length % 2 === 1
                  ? "md:col-span-2 xl:col-span-1"
                  : ""
              }
            >
              <article className="surface-card surface-card-hover group relative flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="relative overflow-hidden border-b border-white/8 bg-[#0a1210] p-6 sm:p-7">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(52,211,153,0.28),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.12),transparent_40%)]" />
                  <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:28px_28px]" />
                  <div className="relative flex min-h-[210px] flex-col justify-between sm:min-h-[240px]">
                    <div className="flex items-start justify-between gap-4">
                      <Badge tone="accent" className="backdrop-blur-sm">
                        {project.category}
                      </Badge>
                      <span className="font-display text-5xl font-semibold tracking-[-0.05em] text-emerald-100/15 sm:text-6xl">
                        {project.imageLabel}
                      </span>
                    </div>

                    <div>
                      <div className="inline-flex max-w-full rounded-2xl border border-emerald-400/20 bg-black/20 px-4 py-3 backdrop-blur-sm">
                        <div className="min-w-0">
                          <p className="text-xs uppercase tracking-[0.18em] text-emerald-200/70">
                            Project
                          </p>
                          <p className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
                            {project.name}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-emerald-200/90">
                        {project.role}
                      </p>
                      <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.03em] text-foreground sm:text-2xl">
                        {project.tagline}
                      </h3>
                    </div>
                    <a
                      href={`#case-study-${project.slug}`}
                      className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-muted transition-all duration-200 group-hover:border-emerald-400/25 group-hover:bg-emerald-400/10 group-hover:text-emerald-200 focus-ring"
                      aria-label={`View ${project.name} case study`}
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  </div>

                  <p className="mt-4 text-base leading-7 text-muted">
                    {project.description}
                  </p>

                  <div className="mt-5 rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                      Problem it solves
                    </p>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      {project.problem}
                    </p>
                  </div>

                  <div className="mt-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                      Technologies
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.map((item) => (
                        <Badge key={item}>{item}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/8 pt-5">
                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                      {project.highlights.map((point) => (
                        <span key={point} className="inline-flex items-center gap-2">
                          <span className="h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                          <span>{point}</span>
                        </span>
                      ))}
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
