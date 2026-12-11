import { Code2, Palette, Wrench } from "lucide-react";
import { skills } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";

const icons = [Palette, Code2, Wrench];

export function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="container-shell">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Skills & Tools"
              title="The skills behind the work."
              description="A strong mix of design thinking and frontend engineering, built for creating products that feel polished and perform well."
            />
            <p className="max-w-sm text-sm leading-7 text-muted md:text-right">
              I work across the product journey — from shaping the experience to
              building the interface.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((group, index) => {
            const Icon = icons[index] ?? Wrench;
            return (
              <Reveal key={group.title} delay={index * 0.08} className="h-full">
                <div className="surface-card surface-card-hover group relative h-full overflow-hidden rounded-3xl p-6 sm:p-7">
                  <div className="absolute -top-20 -right-16 h-40 w-40 rounded-full bg-emerald-400/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-60" />
                  <div className="relative">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-200">
                        <Icon size={22} />
                      </div>
                      <span className="font-display text-sm text-muted-2">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground">
                      {group.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted sm:text-[15px]">
                      {group.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2.5">
                      {group.items.map((item) => (
                        <Badge
                          key={item}
                          className="bg-white/[0.03] text-zinc-200 border-white/10"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
