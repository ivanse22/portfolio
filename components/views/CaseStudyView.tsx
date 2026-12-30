"use client";

import Image from "next/image";
import Link from "next/link";
import { Page } from "@/components/layout/Page";
import { BlueprintDiagram } from "@/components/blocks/BlueprintDiagram";
import { PhoneVideoGrid } from "@/components/blocks/PhoneVideoGrid";
import { QuadraComponentBento } from "@/components/blocks/QuadraComponentBento";
import { QuadraEquationBanner } from "@/components/blocks/QuadraEquationBanner";
import { QuadraResearchInsights } from "@/components/blocks/QuadraResearchInsights";
import { QuadraV2Callouts } from "@/components/blocks/QuadraV2Callouts";
import {
  CjNavBeforeAfter,
  CjNavSpecsBento,
  CjNavMobileShowcase,
  CjNavResultBento,
} from "@/components/blocks/CjNavBentos";
import { CjNavBlueprint } from "@/components/blocks/CjNavBlueprint";
import { CjNavPrototype } from "@/components/blocks/CjNavPrototype";
import { Rise } from "@/components/motion/Reveal";
import { projects, type CaseImage, type Project } from "@/lib/projects";
import { getLocalizedProject } from "@/lib/projects-es";
import { useLocale } from "@/lib/i18n";

function CaseVisual({ img }: { img: CaseImage }) {
  return (
    <figure className="space-y-2">
      {img.src === "component://quadra-equation" ? (
        <QuadraEquationBanner />
      ) : img.src === "component://quadra-insights" ? (
        <QuadraResearchInsights />
      ) : img.src === "component://quadra-v2-callouts" ? (
        <QuadraV2Callouts />
      ) : img.src === "component://cj-nav-before-after" ? (
        <CjNavBeforeAfter />
      ) : img.src === "component://cj-nav-specs-bento" ? (
        <CjNavSpecsBento />
      ) : img.src === "component://cj-nav-mobile-showcase" ? (
        <CjNavMobileShowcase />
      ) : img.src === "component://cj-nav-result-bento" ? (
        <CjNavResultBento />
      ) : img.src === "component://cj-nav-blueprint" ? (
        <CjNavBlueprint />
      ) : img.src === "component://cj-nav-prototype" ? (
        <CjNavPrototype />
      ) : img.placeholder ? (
        <div
          style={{ aspectRatio: `${img.width} / ${img.height}` }}
          className="w-full rounded-[4px] border border-dashed border-[var(--line)] bg-[var(--bg-2)] flex flex-col items-center justify-center text-center px-6 py-8 gap-2"
        >
          <span className="font-mono text-[11px] text-[var(--signal)] tracking-wider">
            PLACEHOLDER · NEW VISUAL
          </span>
          <div className="text-base md:text-lg font-semibold tracking-tight text-[var(--ink)]">
            {img.placeholder.title}
          </div>
          <p className="font-mono text-xs text-[var(--ink-2)] max-w-xl leading-relaxed">
            {img.placeholder.spec}
          </p>
        </div>
      ) : (
        <div className="w-full rounded-[4px] border border-[var(--line)] overflow-hidden bg-[var(--bg-2)]">
          {img.video ? (
            <video
              src={img.video}
              poster={img.src}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={img.alt}
              className="w-full aspect-[16/10] object-cover block"
            />
          ) : (
            <Image
              src={img.src}
              width={img.width}
              height={img.height}
              alt={img.alt}
              quality={95}
              unoptimized={img.src.endsWith(".gif")}
              className="w-full h-auto block"
              sizes="(max-width: 1024px) 100vw, 836px"
            />
          )}
        </div>
      )}

      {img.caption && (
        <figcaption className="font-mono text-[11px] text-[var(--ink-3)] leading-relaxed">
          {img.caption}
        </figcaption>
      )}
    </figure>
  );
}

export function CaseStudyView({
  project: rawProject,
  nextProject: rawNext,
}: {
  project: Project;
  nextProject: Project;
}) {
  const { locale } = useLocale();
  const isEs = locale === "es";
  const project = getLocalizedProject(rawProject, locale);
  const nextProject = getLocalizedProject(rawNext, locale);

  return (
    <Page>
      {/* ——— Case Hero ——— */}
      <header className="border-b border-[var(--line)] px-[var(--pad-x)] pt-12 pb-16 md:pt-16 md:pb-24">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[var(--ink-3)] mb-10">
            <Link
              href="/work"
              transitionTypes={["nav-back"]}
              className="inline-flex items-center gap-2 text-[var(--ink-2)] hover:text-[var(--ink)] transition-colors"
            >
              <span>←</span>
              <span className="link-underline">{isEs ? "Todos los casos" : "All work"}</span>
            </Link>
            <span>
              {project.index} / {String(projects.length).padStart(2, "0")} · {project.pillar}
            </span>
          </div>

          <div className="max-w-[920px] space-y-5">
            <p className="font-mono text-xs text-[var(--signal)]">
              {project.eyebrow ?? `${project.client} · ${project.year}`}
            </p>
            <h1 className="text-[clamp(36px,5.6vw,80px)] font-semibold tracking-[-0.04em] leading-[0.96]">
              {project.title}
            </h1>
            <p className="text-lg md:text-xl text-[var(--ink-2)] max-w-[60ch] leading-relaxed">
              {project.subtitle}
            </p>
          </div>

          <div className="mt-12">
            {project.heroImage ? (
              project.heroImage.placeholder ? (
                <div
                  style={{ aspectRatio: `${project.heroImage.width} / ${project.heroImage.height}` }}
                  className="w-full rounded-[4px] border border-dashed border-[var(--line)] bg-[var(--bg-2)] flex flex-col items-center justify-center text-center px-6 py-12 gap-2"
                >
                  <span className="font-mono text-[11px] text-[var(--signal)] tracking-wider">
                    PLACEHOLDER · NEW VISUAL
                  </span>
                  <div className="text-base md:text-lg font-semibold tracking-tight text-[var(--ink)]">
                    {project.heroImage.placeholder.title}
                  </div>
                  <p className="font-mono text-xs text-[var(--ink-2)] max-w-xl leading-relaxed">
                    {project.heroImage.placeholder.spec}
                  </p>
                </div>
              ) : (
                <div
                  style={
                    project.heroImage.width / project.heroImage.height >= 2
                      ? { aspectRatio: `${project.heroImage.width} / ${project.heroImage.height}` }
                      : undefined
                  }
                  className={`w-full rounded-[4px] border border-[var(--line)] overflow-hidden bg-[var(--bg-2)] ${
                    project.heroImage.width / project.heroImage.height >= 2 ? "" : "aspect-[16/10]"
                  }`}
                >
                  <Image
                    src={project.heroImage.src}
                    width={project.heroImage.width}
                    height={project.heroImage.height}
                    alt={project.heroImage.alt}
                    quality={95}
                    priority
                    className="w-full h-full object-cover"
                    sizes="(max-width: 1440px) 100vw, 1360px"
                  />
                </div>
              )
            ) : (
              <BlueprintDiagram type={project.diagramType} specCode={project.specCode} size="lg" />
            )}
          </div>
        </div>
      </header>

      {/* ——— Case Body ——— */}
      <div className="px-[var(--pad-x)] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-8 border-t border-[var(--line)] pt-6">
            <dl className="grid grid-cols-2 gap-y-5 gap-x-6 text-sm">
              <div>
                <dt className="font-mono text-[11px] text-[var(--ink-3)]">
                  {project.clientLabel ?? (isEs ? "Cliente" : "Client")}
                </dt>
                <dd className="font-medium mt-1">{project.client}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[var(--ink-3)]">
                  {isEs ? "Rol" : "Role"}
                </dt>
                <dd className="font-medium mt-1">{project.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[var(--ink-3)]">
                  {isEs ? "Duración" : "Timeline"}
                </dt>
                <dd className="font-medium mt-1">{project.timeline}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[var(--ink-3)]">
                  {isEs ? "Año" : "Year"}
                </dt>
                <dd className="font-medium mt-1">{project.year}</dd>
              </div>
            </dl>

            <div className="pt-5 border-t border-[var(--line)] space-y-1.5">
              <div className="font-mono text-[11px] text-[var(--ink-3)]">
                {isEs ? "Resultado Clave" : "Key Outcome"}
              </div>
              <p className="text-sm font-medium text-[var(--ink)] leading-snug">
                {project.headlineResult}
              </p>
            </div>

            <div className="pt-5 border-t border-[var(--line)] space-y-2.5">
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

            <nav
              aria-label={isEs ? "Secciones del caso" : "Case study sections"}
              className="pt-5 border-t border-[var(--line)] space-y-2 font-mono text-xs text-[var(--ink-2)]"
            >
              <div className="text-[11px] text-[var(--ink-3)]">
                {isEs ? "Contenido" : "Contents"}
              </div>
              <a href="#problem" className="block hover:text-[var(--ink)] transition-colors">
                {isEs ? "01 · Problema y Contexto" : "01 · Problem & Context"}
              </a>
              <a href="#process" className="block hover:text-[var(--ink)] transition-colors">
                {isEs ? "02 · Proceso y Ejecución" : "02 · Process & Execution"}
              </a>
              <a href="#decisions" className="block hover:text-[var(--ink)] transition-colors">
                {isEs ? "03 · Decisiones Clave" : "03 · Key Decisions"}
              </a>
              <a href="#outcomes" className="block hover:text-[var(--ink)] transition-colors">
                {isEs ? "04 · Resultados e Impacto" : "04 · Outcomes & Impact"}
              </a>
            </nav>
          </aside>

          {/* Main Narrative */}
          <div className="lg:col-span-8 space-y-20">
            {(() => {
              const introSection = ((project.introImages && project.introImages.length > 0) ||
                project.introBento ||
                (project.introVideos && project.introVideos.length > 0)) && (
                <Rise className={`space-y-6${project.problemFirst ? " pb-16 border-b border-[var(--line)]" : ""}`}>
                  {project.introImages?.map((img) => (
                    <div key={img.src} className="space-y-6">
                      <CaseVisual img={img} />

                      {img.src.endsWith("intro-01.png") && project.introBento === "quadra-components" && (
                        <QuadraComponentBento />
                      )}
                    </div>
                  ))}

                  {project.introVideos && project.introVideos.length > 0 && (
                    <div className="pt-2">
                      <PhoneVideoGrid videos={project.introVideos} />
                    </div>
                  )}
                </Rise>
              );

              const problemSection = (
                <Rise className="space-y-6 pb-16 border-b border-[var(--line)]">
                  <span id="problem" className="scroll-mt-24 font-mono text-xs text-[var(--signal)] block">
                    {isEs ? "01 / Problema y Contexto" : "01 / Problem & Context"}
                  </span>
                  <h2 className="text-2xl md:text-4xl font-semibold tracking-[-0.03em] leading-[1.15]">
                    {project.problem}
                  </h2>
                  <p className="text-base md:text-lg text-[var(--ink-2)] leading-relaxed">
                    {project.context}
                  </p>

                  {project.problemImages && project.problemImages.length > 0 && (
                    <div className="space-y-6 pt-4">
                      <CaseVisual img={project.problemImages[0]} />

                      {project.problemBento && (
                        <div className="grid gap-4">
                          <div className="w-full aspect-[836/280] rounded-[4px] border border-[var(--line)] overflow-hidden bg-[var(--bg-2)] flex flex-col items-center justify-center text-center">
                            {project.problemBento.top ? (
                              <Image
                                src={project.problemBento.top.src}
                                width={project.problemBento.top.width}
                                height={project.problemBento.top.height}
                                alt={project.problemBento.top.alt}
                                quality={95}
                                className="w-full h-full object-cover"
                                sizes="(max-width: 1024px) 100vw, 836px"
                              />
                            ) : (
                              <div className="px-4 space-y-1 font-mono">
                                <div className="text-xs text-[var(--ink-2)]">BENTO / TOP WIDE</div>
                                <div className="text-[11px] text-[var(--ink-3)]">836 × 280 · Placeholder</div>
                              </div>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div
                              style={
                                project.problemBento.left
                                  ? { aspectRatio: `${project.problemBento.left.width} / ${project.problemBento.left.height}` }
                                  : undefined
                              }
                              className={`w-full sm:h-full rounded-[4px] border border-[var(--line)] overflow-hidden bg-[var(--bg-2)] flex flex-col items-center justify-center text-center ${
                                project.problemBento.left ? "" : "aspect-[410/500]"
                              }`}
                            >
                              {project.problemBento.left ? (
                                <Image
                                  src={project.problemBento.left.src}
                                  width={project.problemBento.left.width}
                                  height={project.problemBento.left.height}
                                  alt={project.problemBento.left.alt}
                                  quality={95}
                                  className="w-full h-full object-cover"
                                  sizes="(max-width: 640px) 100vw, 410px"
                                />
                              ) : (
                                <div className="px-4 space-y-1 font-mono">
                                  <div className="text-xs text-[var(--ink-2)]">BENTO / LEFT TALL</div>
                                  <div className="text-[11px] text-[var(--ink-3)]">410 × 500 · Placeholder</div>
                                </div>
                              )}
                            </div>

                            <div className="grid grid-rows-2 gap-4">
                              <div
                                style={
                                  project.problemBento.rightTop
                                    ? { aspectRatio: `${project.problemBento.rightTop.width} / ${project.problemBento.rightTop.height}` }
                                    : undefined
                                }
                                className={`w-full rounded-[4px] border border-[var(--line)] overflow-hidden bg-[var(--bg-2)] flex flex-col items-center justify-center text-center ${
                                  project.problemBento.rightTop ? "" : "aspect-[410/242]"
                                }`}
                              >
                                {project.problemBento.rightTop ? (
                                  project.problemBento.rightTop.video ? (
                                    <video
                                      src={project.problemBento.rightTop.video}
                                      autoPlay
                                      muted
                                      loop
                                      playsInline
                                      preload="metadata"
                                      aria-label={project.problemBento.rightTop.alt}
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <Image
                                      src={project.problemBento.rightTop.src}
                                      width={project.problemBento.rightTop.width}
                                      height={project.problemBento.rightTop.height}
                                      alt={project.problemBento.rightTop.alt}
                                      quality={95}
                                      unoptimized={project.problemBento.rightTop.src.endsWith(".gif")}
                                      className="w-full h-full object-cover"
                                      sizes="(max-width: 640px) 100vw, 410px"
                                    />
                                  )
                                ) : (
                                  <div className="px-4 space-y-1 font-mono">
                                    <div className="text-xs text-[var(--ink-2)]">BENTO / RIGHT TOP</div>
                                    <div className="text-[11px] text-[var(--ink-3)]">410 × 242 · Placeholder</div>
                                  </div>
                                )}
                              </div>

                              <div
                                style={
                                  project.problemBento.rightBottomGif
                                    ? { aspectRatio: `${project.problemBento.rightBottomGif.width} / ${project.problemBento.rightBottomGif.height}` }
                                    : undefined
                                }
                                className={`w-full rounded-[4px] border border-[var(--line)] overflow-hidden bg-[var(--bg-2)] flex flex-col items-center justify-center text-center ${
                                  project.problemBento.rightBottomGif ? "" : "aspect-[410/242]"
                                }`}
                              >
                                {project.problemBento.rightBottomGif ? (
                                  <Image
                                    src={project.problemBento.rightBottomGif.src}
                                    width={project.problemBento.rightBottomGif.width}
                                    height={project.problemBento.rightBottomGif.height}
                                    alt={project.problemBento.rightBottomGif.alt}
                                    quality={95}
                                    unoptimized={project.problemBento.rightBottomGif.src.endsWith(".gif")}
                                    className="w-full h-full object-cover"
                                    sizes="(max-width: 640px) 100vw, 410px"
                                  />
                                ) : (
                                  <div className="px-4 space-y-1 font-mono">
                                    <div className="text-xs text-[var(--signal)]">
                                      BENTO / RIGHT BOTTOM (GIF)
                                    </div>
                                    <div className="text-[11px] text-[var(--ink-3)]">
                                      410 × 242 · GIF / Image Placeholder
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {project.problemImages.slice(1).map((img) => (
                        <CaseVisual key={img.src} img={img} />
                      ))}
                    </div>
                  )}
                </Rise>
              );

              return project.problemFirst ? (
                <>
                  {problemSection}
                  {introSection}
                </>
              ) : (
                <>
                  {introSection}
                  {problemSection}
                </>
              );
            })()}

            {/* 02. Process Steps */}
            <section id="process" className="scroll-mt-24 space-y-10 pb-16 border-b border-[var(--line)]">
              <span className="font-mono text-xs text-[var(--signal)] block">
                {isEs ? "02 / Proceso y Ejecución" : "02 / Process & Execution"}
              </span>
              <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {project.steps.map((step) => (
                  <Rise key={step.index} className="py-8 space-y-6">
                    {project.compactStepMedia && step.images && step.images.length > 0 ? (
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                          <div className="md:col-span-7 space-y-2">
                            <span className="font-mono text-xs text-[var(--ink-3)] block">
                              {step.index} · {step.phase}
                            </span>
                            <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
                            <p className="text-sm md:text-base text-[var(--ink-2)] leading-relaxed pt-1">
                              {step.summary}
                            </p>
                            <span className="inline-block font-mono text-[11px] text-[var(--ink-3)] pt-1">
                              {step.specNote}
                            </span>
                          </div>
                          <div className="md:col-span-5 flex md:justify-end">
                            <div className="w-full max-w-[320px] rounded-[4px] border border-[var(--line)] overflow-hidden bg-[var(--bg-2)]">
                              <Image
                                src={step.images[0].src}
                                width={step.images[0].width}
                                height={step.images[0].height}
                                alt={step.images[0].alt}
                                quality={95}
                                unoptimized={step.images[0].src.endsWith(".gif")}
                                className="w-full h-auto max-h-[260px] object-contain block"
                                sizes="(max-width: 768px) 100vw, 320px"
                              />
                            </div>
                          </div>
                        </div>

                        {step.images.length > 1 && (
                          <div className="space-y-6 pt-2">
                            {step.images.slice(1).map((img) => (
                              <CaseVisual key={img.src} img={img} />
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                          <div className="md:col-span-4 space-y-1">
                            <span className="font-mono text-xs text-[var(--ink-3)]">
                              {step.index} · {step.phase}
                            </span>
                            <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
                          </div>
                          <div className="md:col-span-8 space-y-2">
                            <p className="text-sm md:text-base text-[var(--ink-2)] leading-relaxed">
                              {step.summary}
                            </p>
                            <span className="inline-block font-mono text-[11px] text-[var(--ink-3)]">
                              {step.specNote}
                            </span>
                          </div>
                        </div>

                        {step.images && step.images.length > 0 && (
                          <div className="space-y-6">
                            {step.images.map((img) => (
                              <CaseVisual key={img.src} img={img} />
                            ))}
                          </div>
                        )}
                      </>
                    )}

                    {step.videos && step.videos.length > 0 && (
                      <div className="pt-2">
                        <PhoneVideoGrid videos={step.videos} />
                      </div>
                    )}
                  </Rise>
                ))}
              </div>
            </section>

            {/* 03. Decision Log */}
            <section id="decisions" className="scroll-mt-24 space-y-8 pb-16 border-b border-[var(--line)]">
              <span className="font-mono text-xs text-[var(--signal)] block">
                {isEs ? "03 / Decisiones Clave de Diseño" : "03 / Key Design Decisions"}
              </span>
              <div className="grid gap-6">
                {project.decisions.map((d) => (
                  <Rise
                    key={d.id}
                    className="border border-[var(--line)] bg-[var(--surface)] rounded-[3px] p-6 space-y-3"
                  >
                    <div className="flex items-center justify-between font-mono text-xs text-[var(--ink-3)]">
                      <span>{d.id}</span>
                      <span>{isEs ? "DECISIÓN" : "DECISION"}</span>
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight">{d.title}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[var(--line)] text-sm">
                      <div>
                        <span className="font-mono text-[11px] text-[var(--ink-3)] block mb-1">
                          {isEs ? "POR QUÉ" : "WHY"}
                        </span>
                        <p className="text-[var(--ink-2)] leading-relaxed">{d.rationale}</p>
                      </div>
                      <div>
                        <span className="font-mono text-[11px] text-[var(--ok)] block mb-1">
                          {isEs ? "RESULTADO" : "OUTCOME"}
                        </span>
                        <p className="text-[var(--ink)] leading-relaxed">{d.outcome}</p>
                      </div>
                    </div>
                  </Rise>
                ))}
              </div>

              {project.decisionImages && project.decisionImages.length > 0 && (
                <div className="space-y-6 pt-4">
                  {project.decisionImages.map((img) => (
                    <CaseVisual key={img.src} img={img} />
                  ))}
                </div>
              )}
            </section>

            {/* 04. Outcomes */}
            <section
              id="outcomes"
              className="scroll-mt-24 rounded-[6px] bg-[var(--signal)] text-white p-8 md:p-10 space-y-8"
            >
              <span className="font-mono text-xs text-white/80 block">
                {isEs ? "04 / Resultados e Impacto" : "04 / Outcomes & Impact"}
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {project.metrics.map((m) => (
                  <Rise
                    key={m.label}
                    className="border-t border-white/25 pt-5 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-3">
                      <span className="block text-4xl md:text-5xl font-semibold tracking-[-0.04em] tabular-nums text-white">
                        {m.value}
                      </span>
                      <span className="block text-sm text-white/85 leading-relaxed">
                        {m.label}
                      </span>
                    </div>
                    {m.spec && (
                      <span className="font-mono text-[10px] tracking-wider text-white/70 pt-1">
                        {m.spec}
                      </span>
                    )}
                  </Rise>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* ——— Next Case Handshake ——— */}
      <section className="border-t border-[var(--line)] bg-[var(--bg-2)]/45 px-[var(--pad-x)] py-16 md:py-20">
        <div className="max-w-[1360px] mx-auto">
          <Link
            href={`/work/${nextProject.slug}`}
            transitionTypes={["nav-forward"]}
            data-cursor={isEs ? "Siguiente caso" : "Next case"}
            className="plate group block"
          >
            <div className="font-mono text-xs text-[var(--ink-3)] mb-3">
              {isEs ? "Siguiente caso de estudio" : "Next case study"} · {nextProject.index} /{" "}
              {String(projects.length).padStart(2, "0")}
            </div>
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
              <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.035em]">
                <span className="plate-title">{nextProject.title}</span>
              </h2>
              <span className="font-mono text-xs text-[var(--ink-2)]">
                {nextProject.client} · {nextProject.year} <span className="plate-arrow">→</span>
              </span>
            </div>
          </Link>
        </div>
      </section>
    </Page>
  );
}
