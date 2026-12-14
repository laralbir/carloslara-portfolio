import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  ExternalLink,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { AccessibleModal } from "./ui/AccessibleModal";
import { useLanguage } from "@/context/LanguageContext";

interface ProjectItem {
  id: string;
  titleKey: string;
  tagKey: string;
  problemKey: string;
  solutionKey: string;
  impactKey: string;
  githubUrl?: string;
  demoUrl?: string;
  tags: string[];
  featured?: boolean;
}

function getVisibleSlidesCount(): number {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

export const ProjectsSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState<number>(() => getVisibleSlidesCount());
  const [statusAnnouncement, setStatusAnnouncement] = useState("");
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pendingTargetRef = useRef<number | null>(null);
  const lastAnnouncedRef = useRef<number>(0);

  const tr = useCallback(
    (key: string, esFallback: string, enFallback: string, vaFallback?: string) => {
      const val = t(key);
      if (val && val !== key) return val;
      if (language === "en") return enFallback;
      if (language === "va") return vaFallback || esFallback;
      return esFallback;
    },
    [t, language]
  );

  const projects: ProjectItem[] = [
    {
      id: "personal5",
      titleKey: "projects.personal5.title",
      tagKey: "projects.personal5.tag",
      problemKey: "projects.personal5.problem",
      solutionKey: "projects.personal5.solution",
      impactKey: "projects.personal5.impact",
      githubUrl: "https://github.com/laralbir/japan-travel-tools",
      tags: ["Android Kotlin", "Jetpack Compose", "Offline-First", "Gemini AI & ML Kit OCR", "SDD & TDD"],
      featured: true,
    },
    {
      id: "personal3",
      titleKey: "projects.personal3.title",
      tagKey: "projects.personal3.tag",
      problemKey: "projects.personal3.problem",
      solutionKey: "projects.personal3.solution",
      impactKey: "projects.personal3.impact",
      tags: ["Python / Flask", "PyWebView", "Kodi JSON-RPC", "Spotify API", "VU-Meter"],
    },
    {
      id: "personal8",
      titleKey: "projects.personal8.title",
      tagKey: "projects.personal8.tag",
      problemKey: "projects.personal8.problem",
      solutionKey: "projects.personal8.solution",
      impactKey: "projects.personal8.impact",
      githubUrl: "https://github.com/laralbir/warules-mcp",
      demoUrl: "https://laralbir.github.io/warules-mcp/",
      tags: ["MCP Server", "Python 3.11", "SQLite FTS5", "sqlite-wasm", "SDD & TDD"],
      featured: true,
    },
    {
      id: "personal6",
      titleKey: "projects.personal6.title",
      tagKey: "projects.personal6.tag",
      problemKey: "projects.personal6.problem",
      solutionKey: "projects.personal6.solution",
      impactKey: "projects.personal6.impact",
      githubUrl: "https://github.com/laralbir/ext2drive",
      tags: ["Android Kotlin", "Jetpack Compose", "Google Drive API", "USB OTG / SD", "SDD & TDD"],
    },
    {
      id: "personal7",
      titleKey: "projects.personal7.title",
      tagKey: "projects.personal7.tag",
      problemKey: "projects.personal7.problem",
      solutionKey: "projects.personal7.solution",
      impactKey: "projects.personal7.impact",
      githubUrl: "https://github.com/laralbir/img2asciiIM",
      tags: ["Android Kotlin", "Jetpack Compose", "Offline-First", "Braille & ASCII", "SDD & TDD"],
    },
    {
      id: "personal4",
      titleKey: "projects.personal4.title",
      tagKey: "projects.personal4.tag",
      problemKey: "projects.personal4.problem",
      solutionKey: "projects.personal4.solution",
      impactKey: "projects.personal4.impact",
      githubUrl: "https://github.com/laralbir/md-gh-navigator",
      tags: ["Android Kotlin", "Jetpack Compose", "Antigravity Agents", "Mermaid", "SDD"],
    },
    {
      id: "personal2",
      titleKey: "projects.personal2.title",
      tagKey: "projects.personal2.tag",
      problemKey: "projects.personal2.problem",
      solutionKey: "projects.personal2.solution",
      impactKey: "projects.personal2.impact",
      tags: ["Reverse Engineering", "Embedded Linux", "SquashFS", "Claude Code"],
    },
  ];

  const stepCount = Math.max(1, projects.length - visibleCount + 1);
  const maxStepIndex = stepCount - 1;

  // Keep reachable step count synced with responsive breakpoint columns
  useEffect(() => {
    const handleResize = () => {
      const nextVisible = getVisibleSlidesCount();
      setVisibleCount(nextVisible);
      const nextMax = Math.max(0, projects.length - nextVisible);
      setActiveIndex((prev) => Math.min(prev, nextMax));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [projects.length]);

  const getNearestSlideIndex = useCallback(
    (track: HTMLDivElement): number => {
      const slides = Array.from(track.children) as HTMLElement[];
      if (!slides.length) return 0;

      const currentScroll = track.scrollLeft;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      let nearestIdx = 0;
      let minDistance = Infinity;

      for (let idx = 0; idx <= maxStepIndex && idx < slides.length; idx++) {
        const slide = slides[idx];
        const snapPos =
          idx === maxStepIndex
            ? maxScroll
            : Math.min(Math.max(0, slide.offsetLeft - track.offsetLeft), maxScroll);
        const dist = Math.abs(currentScroll - snapPos);
        if (dist < minDistance) {
          minDistance = dist;
          nearestIdx = idx;
        }
      }

      return nearestIdx;
    },
    [maxStepIndex]
  );

  const formatPositionLabel = useCallback(
    (index: number, total: number) => {
      const base = tr("projects.carouselSlideLabel", "{current} de {total}", "{current} of {total}", "{current} de {total}");
      return base
        .replace("{current}", String(index + 1))
        .replace("{total}", String(total));
    },
    [tr]
  );

  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      const bounded = ((targetIdx % stepCount) + stepCount) % stepCount;
      pendingTargetRef.current = bounded;
      setActiveIndex(bounded);
      lastAnnouncedRef.current = bounded;
      setStatusAnnouncement(`${formatPositionLabel(bounded, stepCount)}: ${t(projects[bounded].titleKey)}`);

      const track = trackRef.current;
      if (!track) return;

      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const slideEl = track.children[bounded] as HTMLElement | undefined;
      const targetLeft =
        bounded === maxStepIndex
          ? maxScroll
          : slideEl
            ? Math.min(Math.max(0, slideEl.offsetLeft - track.offsetLeft), maxScroll)
            : 0;
      const prefersReduced =
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (typeof track.scrollTo === "function") {
        track.scrollTo({
          left: targetLeft,
          behavior: prefersReduced ? "auto" : "smooth",
        });
      }
    },
    [projects, stepCount, maxStepIndex, formatPositionLabel, t]
  );

  // Sync active marker on native scroll (throttled with rAF) and announce only on settle
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId: number | null = null;
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    const supportsScrollEnd = typeof window !== "undefined" && "onscrollend" in window;

    const handleSettle = () => {
      if (pendingTargetRef.current !== null) {
        pendingTargetRef.current = null;
        return;
      }
      const settled = getNearestSlideIndex(track);
      setActiveIndex((prev) => (prev !== settled ? settled : prev));
      if (settled !== lastAnnouncedRef.current) {
        lastAnnouncedRef.current = settled;
        setStatusAnnouncement(`${formatPositionLabel(settled, stepCount)}: ${t(projects[settled].titleKey)}`);
      }
    };

    const handleScroll = () => {
      if (pendingTargetRef.current === null && rafId === null) {
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          const nearest = getNearestSlideIndex(track);
          setActiveIndex((prev) => (prev !== nearest ? nearest : prev));
        });
      }

      if (!supportsScrollEnd) {
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(handleSettle, 120);
      }
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleSettle);
    }

    return () => {
      track.removeEventListener("scroll", handleScroll);
      if (supportsScrollEnd) {
        track.removeEventListener("scrollend", handleSettle);
      }
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (debounceTimer) clearTimeout(debounceTimer);
    };
  }, [getNearestSlideIndex, formatPositionLabel, projects, stepCount, t]);

  const sliceRangeLabel =
    visibleCount > 1
      ? `${activeIndex + 1}–${Math.min(activeIndex + visibleCount, projects.length)} / ${projects.length}`
      : `${activeIndex + 1} / ${projects.length}`;

  return (
    <section id="projects" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            {tr("projects.titlePrefix", "Cosas Interesantes ", "Interesting Things ", "Coses Interessants ")}
            <span className="bg-gradient-to-r from-teal-700 via-cyan-600 to-emerald-600 dark:from-teal-300 dark:via-cyan-300 dark:to-emerald-300 bg-clip-text text-transparent">
              {tr("projects.titleHighlight", "que He Construido", "I've Built", "que He Construït")}
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {tr(
              "projects.subtitle",
              "Proyectos propios de Android, IA agéntica, hardware y sistemas embebidos en código abierto.",
              "Open-source personal projects spanning native Android, agentic AI, embedded reverse engineering, and custom hardware.",
              "Projectes propis d'Android, IA agèntica, hardware i sistemes encastats en codi obert."
            )}
          </p>
        </div>

        {/* Accessible Horizontal Looping Carousel */}
        <div
          data-testid="projects-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label={tr("projects.carouselAria", "Carrusel de proyectos propios", "Personal projects carousel", "Carrusel de projectes propis")}
          className="relative"
        >
          {/* Previous / Next Controls placed before the track in DOM order */}
          <div className="flex items-center justify-between gap-4 mb-4">
            <span className="text-xs font-mono text-muted-foreground px-3 py-1 rounded-full bg-card/70 border border-border/60">
              {sliceRangeLabel}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                data-direction="previous"
                onClick={() => scrollToSlide(activeIndex - 1)}
                aria-label={tr("projects.carouselPrev", "Proyecto anterior", "Previous project", "Projecte anterior")}
                className="w-11 h-11 rounded-full bg-card/90 border border-border/80 hover:border-primary/60 text-foreground hover:text-primary flex items-center justify-center shadow-sm transition-all cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                data-direction="next"
                onClick={() => scrollToSlide(activeIndex + 1)}
                aria-label={tr("projects.carouselNext", "Siguiente proyecto", "Next project", "Projecte següent")}
                className="w-11 h-11 rounded-full bg-card/90 border border-border/80 hover:border-primary/60 text-foreground hover:text-primary flex items-center justify-center shadow-sm transition-all cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Native Scroll-Snap Carousel Track */}
          <div
            ref={trackRef}
            data-testid="projects-carousel-track"
            className="projects-carousel-track py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-2xl"
            tabIndex={0}
            role="group"
            aria-label={tr("projects.carouselTrackAria", "Lista de proyectos propios", "Personal projects list", "Llista de projectes propis")}
          >
            {projects.map((proj, idx) => {
              const titleText = t(proj.titleKey);
              const viewDetailsAria = tr(
                "projects.viewDetailsAria",
                "Ver ficha detallada de {title}",
                "View detailed specs for {title}",
                "Veure fitxa detallada de {title}"
              ).replace("{title}", titleText);
              const viewGithubAria = tr(
                "projects.viewGithubAria",
                "Ver código de {title} en GitHub",
                "View {title} source code on GitHub",
                "Veure codi de {title} a GitHub"
              ).replace("{title}", titleText);

              return (
                <div
                  key={proj.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={formatPositionLabel(idx, projects.length)}
                  className="projects-carousel-slide"
                >
                  <article className="h-full p-6 rounded-2xl bg-card/70 border border-border/80 backdrop-blur-md hover:border-primary/60 transition-all card-hover flex flex-col justify-between text-left group relative overflow-hidden select-none shadow-md hover:shadow-xl">
                    <div>
                      {/* Category Pill & Expand Hint */}
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                          {proj.featured && (
                            <span className="inline-flex items-center text-xs font-mono px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-400 font-semibold whitespace-nowrap shrink-0">
                              {tr("projects.featured", "★ Destacado", "★ Featured", "★ Destacat")}
                            </span>
                          )}
                          <span className="inline-flex items-center text-xs font-mono px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium whitespace-nowrap max-w-full truncate">
                            {t(proj.tagKey)}
                          </span>
                        </div>
                        <span className="p-1 rounded-full text-muted-foreground group-hover:text-primary transition-colors shrink-0">
                          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-3">
                        {titleText}
                      </h3>

                      {/* Concise Summary (Problem & Scope) */}
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4 max-w-prose line-clamp-3">
                        {t(proj.problemKey)}
                      </p>

                      {/* Tinted Emerald Audited Impact Callout */}
                      <div className="project-impact-box p-3.5 rounded-xl bg-emerald-500/[0.08] border border-emerald-600/20 dark:bg-emerald-950/40 dark:border-emerald-500/30 mb-4">
                        <div className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-bold mb-1 flex items-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{tr("projects.auditedImpact", "Impacto Auditado:", "Audited Impact:", "Impacte Auditat:")}</span>
                        </div>
                        <p className="text-xs text-emerald-800 dark:text-emerald-300 font-medium leading-relaxed line-clamp-2">
                          {t(proj.impactKey)}
                        </p>
                      </div>
                    </div>

                    {/* Footer with Tags and Buttons */}
                    <div>
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/40 mb-4">
                        {proj.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-md text-xs font-mono bg-background/80 border border-border/50 text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                        {proj.tags.length > 3 && (
                          <span className="px-2 py-0.5 rounded-md text-xs font-mono text-muted-foreground bg-muted/40">
                            +{proj.tags.length - 3}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(proj)}
                          aria-label={viewDetailsAria}
                          className="min-h-11 text-xs font-semibold text-primary group-hover:text-primary/80 flex items-center gap-1.5 transition-colors cursor-pointer after:content-[''] after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-md"
                        >
                          <span>{tr("projects.viewDetails", "Ver ficha detallada", "View detailed specs", "Veure fitxa detallada")}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </button>

                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-10 min-h-11 px-3 py-2 rounded-lg bg-card border border-border/60 hover:border-primary/50 text-muted-foreground hover:text-foreground transition-all inline-flex items-center gap-1.5 text-xs font-mono"
                            aria-label={viewGithubAria}
                            title={tr("projects.githubTitle", "Ver repositorio en GitHub", "View repository on GitHub", "Veure repositori a GitHub")}
                          >
                            <GithubIcon className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>

          {/* Visually hidden polite live region updated after user navigation/scroll settles */}
          <p className="sr-only" role="status" aria-live="polite">
            {statusAnnouncement}
          </p>

          {/* Direct Slide Marker Buttons (44x44px hit target, width+color active state) */}
          <nav
            data-testid="projects-carousel-markers"
            aria-label={tr("projects.carouselMarkersAria", "Seleccionar proyecto", "Choose a project", "Seleccionar projecte")}
            className="mt-6 flex items-center justify-center gap-1.5"
          >
            {projects.slice(0, stepCount).map((proj, idx) => {
              const isActive = idx === activeIndex;
              const goToBase = tr("projects.carouselGoTo", "Ir a {title}", "Go to {title}", "Anar a {title}");
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-current={isActive ? "true" : undefined}
                  aria-label={goToBase.replace("{title}", t(proj.titleKey))}
                  className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-full cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span
                    className={`block h-2.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-primary ring-2 ring-primary/30"
                        : "w-2.5 bg-slate-400 hover:bg-slate-600 dark:bg-slate-600 dark:hover:bg-slate-400 border border-slate-500/40 dark:border-slate-400/30"
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Project Detail Modal via AccessibleModal */}
        <AccessibleModal
          isOpen={Boolean(selectedProject)}
          onClose={() => setSelectedProject(null)}
          titleId="project-modal-title"
          testId="project-detail-modal"
          maxWidthClass="max-w-2xl"
          panelClassName="p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        >
          {selectedProject && (
            <div className="relative text-left">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute -top-2 -right-2 min-w-11 min-h-11 inline-flex items-center justify-center rounded-full hover:bg-background/80 text-muted-foreground hover:text-foreground cursor-pointer"
                aria-label={tr("projects.modalCloseAria", "Cerrar modal", "Close modal", "Tancar modal")}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-xs font-mono text-primary font-semibold mb-2 pr-10">
                {t(selectedProject.tagKey)}
              </div>
              <h3 id="project-modal-title" className="text-2xl font-bold text-foreground mb-4 pr-10">
                {t(selectedProject.titleKey)}
              </h3>

              <div className="space-y-4 text-sm leading-relaxed mb-6 max-w-prose">
                <div>
                  <h4 className="font-mono text-xs text-amber-700 dark:text-amber-400 font-semibold mb-1">
                    {tr("projects.modalProblem", "EL PROBLEMA DE NEGOCIO:", "THE BUSINESS PROBLEM:", "EL PROBLEMA DE NEGOCI:")}
                  </h4>
                  <p className="text-muted-foreground">{t(selectedProject.problemKey)}</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs text-cyan-700 dark:text-cyan-400 font-semibold mb-1">
                    {tr("projects.modalSolution", "LA SOLUCIÓN TÉCNICA:", "THE TECHNICAL SOLUTION:", "LA SOLUCIÓ TÈCNICA:")}
                  </h4>
                  <p className="text-muted-foreground">{t(selectedProject.solutionKey)}</p>
                </div>
                <div className="project-impact-box p-3.5 rounded-xl bg-emerald-500/[0.08] border border-emerald-600/20 dark:bg-emerald-950/40 dark:border-emerald-500/30">
                  <h4 className="font-mono text-xs text-emerald-700 dark:text-emerald-400 font-bold mb-1">
                    {tr("projects.modalImpact", "EL RESULTADO / MÉTRICA:", "THE RESULT / METRIC:", "EL RESULTAT / MÈTRICA:")}
                  </h4>
                  <p className="text-emerald-800 dark:text-emerald-300 font-medium">
                    {t(selectedProject.impactKey)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-background border border-border text-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-border/40">
                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 px-4 py-2 rounded-xl text-xs font-semibold font-mono border border-primary/40 text-primary hover:bg-primary/10 transition-all inline-flex items-center gap-2"
                  >
                    <span>Web Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 px-4 py-2 rounded-xl text-xs font-semibold font-mono bg-primary text-primary-foreground hover:bg-primary/90 transition-all inline-flex items-center gap-2"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>{tr("projects.viewRepo", "Ver Repositorio GitHub", "View GitHub Repository", "Veure Repositori GitHub")}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="min-h-11 px-4 py-2 rounded-xl text-xs font-semibold border border-border hover:bg-card text-foreground cursor-pointer"
                >
                  {tr("projects.modalClose", "Cerrar", "Close", "Tancar")}
                </button>
              </div>
            </div>
          )}
        </AccessibleModal>
      </div>
    </section>
  );
};
