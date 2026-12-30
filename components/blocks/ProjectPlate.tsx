"use client";

import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { getLocalizedProject } from "@/lib/projects-es";
import { useLocale } from "@/lib/i18n";
import { BlueprintDiagram } from "@/components/blocks/BlueprintDiagram";
import { RevealFrame } from "@/components/motion/RevealFrame";
import { Rise } from "@/components/motion/Reveal";

export function ProjectPlate({ project: rawProject, total }: { project: Project; total: number }) {
  const { locale } = useLocale();
  const isEs = locale === "es";
  const project = getLocalizedProject(rawProject, locale);

  return (
    <article className="plate border-t border-[var(--line)] pt-12 md:pt-16">
      <Link
        href={`/work/${project.slug}`}
        transitionTypes={["nav-forward"]}
        data-cursor={isEs ? "Ver caso" : "View case"}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        aria-label={`${project.title} — ${isEs ? "leer caso de estudio" : "read case study"}`}
      >
        {/* ——— Left Column: Title, Description & Case Metadata ——— */}
        <Rise className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3 font-mono text-xs text-[var(--ink-3)]">
              <span className="text-[var(--signal)] font-medium tabular-nums">
                {project.index}
                <span className="text-[var(--ink-3)]">/{String(total).padStart(2, "0")}</span>
              </span>
              <span>·</span>
              <span className="plate-meta">{project.pillar}</span>
            </div>

            <h3 className="text-[clamp(28px,3.2vw,46px)] font-semibold leading-[1.04] tracking-[-0.035em]">
              <span className="plate-title">{project.title}</span>
            </h3>

            <p className="text-base md:text-lg leading-relaxed text-[var(--ink-2)]">
              {project.subtitle}
            </p>
          </div>

          <div className="space-y-5 pt-6 border-t border-[var(--line)]">
            <dl className="grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
              <div>
                <dt className="font-mono text-[11px] text-[var(--ink-3)]">
                  {project.clientLabel ?? (isEs ? "Cliente" : "Client")}
                </dt>
                <dd className="font-medium mt-0.5">{project.client}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[var(--ink-3)]">
                  {isEs ? "Rol" : "Role"}
                </dt>
                <dd className="font-medium mt-0.5">{project.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[var(--ink-3)]">
                  {isEs ? "Duración" : "Timeline"}
                </dt>
                <dd className="font-medium mt-0.5">{project.timeline}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[var(--ink-3)]">
                  {isEs ? "Año" : "Year"}
                </dt>
                <dd className="font-medium mt-0.5">{project.year}</dd>
              </div>
            </dl>

            <div className="pt-4 border-t border-[var(--line)] space-y-2">
              <div className="font-mono text-[11px] text-[var(--ink-3)]">
                {isEs ? "Métodos y Stack" : "Methods & Stack"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.tools.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] text-[var(--ink-2)] px-2.5 py-0.5 rounded-[2px] bg-[var(--bg-2)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--line)] space-y-3">
              <div>
                <div className="font-mono text-[11px] text-[var(--ink-3)]">
                  {isEs ? "Resultado" : "Outcome"}
                </div>
                <p className="text-sm font-medium mt-0.5 leading-relaxed">
                  {project.headlineResult}
                </p>
              </div>

              <span className="inline-flex items-center gap-2 text-sm font-medium pt-1">
                <span className="link-underline">
                  {isEs ? "Leer caso de estudio" : "Read case study"}
                </span>
                <span className="plate-arrow font-mono">→</span>
              </span>
            </div>
          </div>
        </Rise>

        {/* ——— Right Column: Visual Content Container ——— */}
        <div className="lg:col-span-7">
          <div className="w-full aspect-[16/10]">
            <RevealFrame className="w-full h-full">
              {project.heroImage ? (
                project.heroImage.placeholder ? (
                  <div className="w-full h-full rounded-[4px] border border-dashed border-[var(--line)] bg-[var(--bg-2)] flex flex-col items-center justify-center text-center px-6 py-8 gap-2">
                    <span className="font-mono text-[11px] text-[var(--signal)] tracking-wider">
                      PLACEHOLDER · NEW VISUAL
                    </span>
                    <div className="text-base md:text-lg font-semibold tracking-tight text-[var(--ink)]">
                      {project.heroImage.placeholder.title}
                    </div>
                    <p className="font-mono text-xs text-[var(--ink-2)] max-w-md leading-relaxed">
                      {project.heroImage.placeholder.spec}
                    </p>
                  </div>
                ) : (
                  <div className="relative w-full h-full rounded-[4px] border border-[var(--line)] overflow-hidden bg-[var(--bg-2)]">
                    <Image
                      src={project.heroImage.src}
                      width={project.heroImage.width}
                      height={project.heroImage.height}
                      alt={project.heroImage.alt}
                      quality={95}
                      className="plate-photo w-full h-full object-cover"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </div>
                )
              ) : (
                <BlueprintDiagram
                  type={project.diagramType}
                  specCode={project.specCode}
                  size="lg"
                />
              )}
            </RevealFrame>
          </div>
        </div>
      </Link>
    </article>
  );
}
