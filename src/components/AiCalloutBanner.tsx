import React, { useState } from "react";
import {
  Bot,
  ShieldCheck,
  CheckCircle,
  ExternalLink,
  Info,
  X,
  FileCode2,
  ArrowRight,
  Terminal,
} from "lucide-react";
import { AccessibleModal } from "./ui/AccessibleModal";
import { useLanguage } from "@/context/LanguageContext";

export const AiCalloutBanner: React.FC = () => {
  const { t, language } = useLanguage();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const tr = (key: string, esFallback: string, enFallback: string, vaFallback?: string) => {
    const val = t(key);
    if (val && val !== key) return val;
    if (language === "en") return enFallback;
    if (language === "va") return vaFallback || esFallback;
    return esFallback;
  };

  const scrollToSdd = () => {
    setIsModalOpen(false);
    const sddElement = document.getElementById("sdd");
    if (sddElement) {
      sddElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      aria-label="Agentic AI Development Disclosure"
      className="relative z-20 px-4 sm:px-6 lg:px-8 py-6 mt-2 sm:-mt-6 mb-4 max-w-7xl mx-auto w-full"
    >
      <div className="relative overflow-hidden rounded-2xl bg-card/90 border border-border/80 shadow-xl backdrop-blur-xl p-5 sm:p-7 transition-all hover:border-primary/40">
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Main Info Box */}
          <div className="flex items-start gap-4 sm:gap-5 flex-1">
            {/* Bot Icon */}
            <div className="relative shrink-0 mt-1">
              <div
                data-testid="ai-bot-icon"
                className="w-12 h-12 rounded-xl bg-card dark:bg-background border border-primary/50 shadow-sm flex items-center justify-center text-primary"
              >
                <Bot className="w-6 h-6" />
              </div>
            </div>

            {/* Content & Badges */}
            <div className="space-y-2.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {/* Main 100% Agentic AI Pill */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary font-mono text-xs font-bold shadow-sm">
                  <Terminal className="w-3.5 h-3.5 shrink-0" />
                  <span>{tr("aiCallout.tag", "100% IA Agéntica & SDD", "100% Agentic AI & SDD")}</span>
                </div>

                {/* Harness Engineering Badge */}
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-700 dark:text-indigo-300 font-mono text-xs font-semibold">
                  {tr("aiCallout.badgeHarness", "Harness Engineering", "Harness Engineering")}
                </span>

                {/* 0 Hallucinations Badge */}
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 font-mono text-xs font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  {tr("aiCallout.badgeZero", "0 Alucinaciones", "0 Hallucinations", "0 Al·lucinacions")}
                </span>

                {/* 100% Verified Badge */}
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-700 dark:text-cyan-300 font-mono text-xs font-semibold">
                  <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                  {tr("aiCallout.badgeVerified", "100% Verificado", "100% Verified", "100% Verificat")}
                </span>

                {/* GitHub Pages Badge */}
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-300 font-mono text-xs font-semibold">
                  GitHub Pages
                </span>
              </div>

              {/* Message */}
              <p className="text-sm sm:text-base text-foreground/90 font-sans leading-relaxed max-w-2xl">
                {tr(
                  "aiCallout.message",
                  "Esta web no la piqué a mano línea a línea: la diseñé y programé con agentes autónomos (Claude Code + Antigravity) aplicando Spec-Driven Development y Harness Engineering (guardarraíles, tests TDD y bucles de verificación automáticos).",
                  "This site wasn't handcrafted line by line: I architected and coded it with autonomous AI agents (Claude Code + Antigravity) applying Spec-Driven Development and Harness Engineering (guardrails, TDD suites, and automated verification loops)."
                )}
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full lg:w-auto shrink-0 pt-2 lg:pt-0">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="min-h-11 flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-semibold bg-card border border-border/80 hover:border-primary/50 text-foreground hover:text-primary transition-all shadow-sm cursor-pointer"
              aria-haspopup="dialog"
              aria-expanded={isModalOpen}
            >
              <Info className="w-4 h-4 text-primary shrink-0" />
              <span>{tr("aiCallout.infoBtn", "Cómo se hizo (SDD)", "How it was built (SDD)")}</span>
            </button>

            <a
              href="https://github.com/laralbir/carloslara-portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-semibold bg-gradient-to-r from-teal-700 to-cyan-700 hover:from-teal-600 hover:to-cyan-600 dark:from-primary dark:to-cyan-400 text-primary-foreground shadow-md transition-all cursor-pointer"
            >
              <span>{tr("aiCallout.action", "Cotillea las specs y commits en GitHub ➔", "Inspect the specs & git log on GitHub ➔")}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>

      {/* SDD Explainer Interactive Modal */}
      <AccessibleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        titleId="sdd-modal-title"
        maxWidthClass="max-w-2xl"
        panelClassName="p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
      >
        <div className="text-left">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-border/50">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                <Terminal className="w-5 h-5" />
              </div>
              <h3
                id="sdd-modal-title"
                className="text-lg sm:text-xl font-bold text-foreground"
              >
                {tr("aiCallout.modalTitle", "Cómo se parió esta web con IA, SDD & Harness Engineering", "How this site was built with AI, SDD & Harness Engineering")}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer shrink-0"
              aria-label="Cerrar modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Description */}
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-prose">
            {tr(
              "aiCallout.modalDesc",
              "Con Spec-Driven Development (SDD) y Harness Engineering, el código no es el punto de partida: es el resultado verificado de especificaciones claras, guardarraíles automáticos y feedback continuo.",
              "With Spec-Driven Development (SDD) and Harness Engineering, code is never the starting point: it is the verified output of clear specifications, automated guardrails, and continuous feedback."
            )}
          </p>

          {/* 4 Steps Breakdown */}
          <div className="mt-6 divide-y divide-border/50 border-t border-border/50 font-mono text-xs">
            <div className="py-3 text-foreground">
              <span className="font-bold text-primary mr-1.5">[FASE 01]</span>
              {tr("aiCallout.modalStep1", "01. Análisis: Quién soy, números reales sin humo, qué busco y especificaciones claras.", "01. Analysis: Who I am, real numbers (no fluff), target goals, and functional specs.")}
            </div>
            <div className="py-3 text-foreground">
              <span className="font-bold text-cyan-700 dark:text-cyan-400 mr-1.5">[FASE 02]</span>
              {tr("aiCallout.modalStep2", "02. Plan: Arquitectura técnica, i18n, estilos sin librerías pesadas y despliegue continuo en GitHub Pages.", "02. Plan: Technical architecture, i18n, zero-runtime CSS theme system, and continuous deployment on GitHub Pages.")}
            </div>
            <div className="py-3 text-foreground">
              <span className="font-bold text-amber-700 dark:text-amber-400 mr-1.5">[FASE 03]</span>
              {tr("aiCallout.modalStep3", "03. Task: Despiece en tareas pequeñas con Definition of Done (DoD) estricto.", "03. Task: Atomic task breakdown with strict Definition of Done (DoD).")}
            </div>
            <div className="py-3 text-foreground">
              <span className="font-bold text-emerald-700 dark:text-emerald-400 mr-1.5">[FASE 04]</span>
              {tr("aiCallout.modalStep4", "04. Implement: Código limpio, tests automáticos, 100/100 en Lighthouse y push continuo.", "04. Implement & Harness: Strict TDD, Opengrep guardrails, 100/100 Lighthouse, and continuous push.")}
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="mt-8 pt-5 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={scrollToSdd}
              className="min-h-11 w-full sm:w-auto text-xs font-mono text-primary hover:underline inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FileCode2 className="w-4 h-4 shrink-0" />
              <span>{tr("sdd.exploreSection", "Explorar sección SDD interactiva", "Explore interactive SDD section", "Explorar secció SDD interactiva")}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>

            <a
              href="https://github.com/laralbir/carloslara-portfolio/tree/main/specs"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-gradient-to-r from-teal-700 to-cyan-700 hover:from-teal-600 hover:to-cyan-600 dark:from-primary dark:to-cyan-400 text-primary-foreground shadow-md transition-all cursor-pointer"
            >
              <span>{tr("aiCallout.modalLink", "Ver las carpetas de especificaciones en GitHub ➔", "View specs directory on GitHub ➔")}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </AccessibleModal>
    </section>
  );
};
