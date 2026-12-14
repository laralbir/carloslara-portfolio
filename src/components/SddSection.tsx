import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  CheckCircle,
  FileCode2,
  Terminal,
  ChevronRight,
  Compass,
  Info,
  ExternalLink,
  X,
} from "lucide-react";
import { AccessibleModal } from "./ui/AccessibleModal";
import { useLanguage } from "@/context/LanguageContext";

interface DeliverableRow {
  label: string;
  detail: string;
}

interface PhaseStep {
  num: string;
  phase: string;
  role: string;
  gate: string;
  title: string;
  desc: string;
  artifact: string;
  highlight: string;
  badgeStyle: string;
  nodeStyle: string;
  deliverables: DeliverableRow[];
}

export const SddSection: React.FC = () => {
  const { t, language } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const tr = (key: string, esFallback: string, enFallback: string, vaFallback?: string) => {
    const val = t(key);
    if (val && val !== key) return val;
    if (language === "en") return enFallback;
    if (language === "va") return vaFallback || esFallback;
    return esFallback;
  };

  const steps: PhaseStep[] = [
    {
      num: "01",
      phase: tr("sdd.step1.phase", "FASE 01", "PHASE 01", "FASE 01"),
      role: "@analyst",
      gate: tr("sdd.step1.gate", "Gate 1 · Análisis", "Gate 1 · Analysis", "Gate 1 · Anàlisi"),
      title: tr("sdd.step1.title", "Elicitación de Requisitos", "Requirements Elicitation", "Elicitació de Requisits"),
      desc: tr(
        "sdd.step1.desc",
        "Objetivos de negocio, métricas auditadas y casos de uso antes de escribir código.",
        "Business goals, audited metrics, and use cases specified before writing any code.",
        "Objectius de negoci, mètriques auditades i casos d'ús abans d'escriure codi."
      ),
      artifact: "specs/01-analisis/SPEC-01.md",
      highlight: tr("sdd.step1.highlight", "Cero ambigüedad", "Zero ambiguity", "Zero ambigüitat"),
      badgeStyle: "bg-teal-500/10 border-teal-500/35 text-teal-700 dark:text-teal-300",
      nodeStyle: "border-teal-500/60 bg-teal-500/15 text-teal-700 dark:text-teal-300",
      deliverables: [
        {
          label: tr("sdd.step1.d1Label", "Alcance & Métricas", "Scope & Metrics", "Abast & Mètriques"),
          detail: tr(
            "sdd.step1.d1Detail",
            "KPIs auditados y límites operativos explícitos antes de diseñar.",
            "Audited KPIs and explicit operational boundaries before designing.",
            "KPIs auditats i límits operatius explícits abans de dissenyar."
          ),
        },
        {
          label: tr("sdd.step1.d2Label", "Contratos de Dominio", "Domain Contracts", "Contractes de Domini"),
          detail: tr(
            "sdd.step1.d2Detail",
            "Casos de uso y restricciones SLA documentadas sin ambigüedad.",
            "Use cases and SLA constraints documented without ambiguity.",
            "Casos d'ús i restriccions SLA documentades sense ambigüitat."
          ),
        },
        {
          label: tr("sdd.step1.d3Label", "Criterio de Salida", "Exit Criteria", "Criteri d'Eixida"),
          detail: tr(
            "sdd.step1.d3Detail",
            "Especificación aprobada y validada antes de pasar a arquitectura.",
            "Approved and validated specification before moving to architecture.",
            "Especificació aprovada i validada abans de passar a arquitectura."
          ),
        },
      ],
    },
    {
      num: "02",
      phase: tr("sdd.step2.phase", "FASE 02", "PHASE 02", "FASE 02"),
      role: "@planner",
      gate: tr("sdd.step2.gate", "Gate 2 · Arquitectura", "Gate 2 · Architecture", "Gate 2 · Arquitectura"),
      title: tr("sdd.step2.title", "Diseño Técnico & ADRs", "Technical Design & ADRs", "Disseny Tècnic & ADRs"),
      desc: tr(
        "sdd.step2.desc",
        "Patrones limpios (EDA, Hexagonal), interfaces y stack justificado sin improvisar.",
        "Clean patterns (EDA, Hexagonal), contracts, and justified stack decisions.",
        "Patrons nets (EDA, Hexagonal), interfícies i stack justificat sense improvisar."
      ),
      artifact: "specs/02-plan/PLAN-01.md",
      highlight: tr("sdd.step2.highlight", "ADRs documentadas", "Documented ADRs", "ADRs documentades"),
      badgeStyle: "bg-cyan-500/10 border-cyan-500/35 text-cyan-700 dark:text-cyan-300",
      nodeStyle: "border-cyan-500/60 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300",
      deliverables: [
        {
          label: tr("sdd.step2.d1Label", "Arquitectura", "Architecture", "Arquitectura"),
          detail: tr(
            "sdd.step2.d1Detail",
            "Patrones Event-Driven y Hexagonal desacoplados con límites claros.",
            "Decoupled Event-Driven and Hexagonal patterns with clear boundaries.",
            "Patrons Event-Driven i Hexagonal desacoblats amb límits clars."
          ),
        },
        {
          label: tr("sdd.step2.d2Label", "Decisiones ADR", "ADR Decisions", "Decisions ADR"),
          detail: tr(
            "sdd.step2.d2Detail",
            "Stack y compromisos técnicos justificados y versionados en el repo.",
            "Justified tech stack and trade-offs versioned in the repository.",
            "Stack i compromisos tècnics justificats i versionats al repositori."
          ),
        },
        {
          label: tr("sdd.step2.d3Label", "Contratos & i18n", "Contracts & i18n", "Contractes & i18n"),
          detail: tr(
            "sdd.step2.d3Detail",
            "Interfaces tipadas y paridad garantizada antes del reparto de tareas.",
            "Typed interfaces and locale parity guaranteed before task breakdown.",
            "Interfícies tipades i paritat garantida abans del repartiment de tasques."
          ),
        },
      ],
    },
    {
      num: "03",
      phase: tr("sdd.step3.phase", "FASE 03", "PHASE 03", "FASE 03"),
      role: "@tasker",
      gate: tr("sdd.step3.gate", "Gate 3 · Backlog Atómico", "Gate 3 · Atomic Backlog", "Gate 3 · Backlog Atòmic"),
      title: tr("sdd.step3.title", "Tareas Atómicas & DoD", "Atomic Tasks & DoD", "Tasques Atòmiques & DoD"),
      desc: tr(
        "sdd.step3.desc",
        "Despiece en tareas independientes con Criterios de Aceptación y DoD verificable.",
        "Isolated work packages with Acceptance Criteria and verifiable Definition of Done.",
        "Desglossament en tasques independents amb Criteris d'Acceptació i DoD verificable."
      ),
      artifact: "specs/03-task/TASK-01.md",
      highlight: tr("sdd.step3.highlight", "DoD verificable", "Verifiable DoD", "DoD verificable"),
      badgeStyle: "bg-amber-500/10 border-amber-500/35 text-amber-700 dark:text-amber-300",
      nodeStyle: "border-amber-500/60 bg-amber-500/15 text-amber-700 dark:text-amber-300",
      deliverables: [
        {
          label: tr("sdd.step3.d1Label", "Vertical Slices", "Vertical Slices", "Vertical Slices"),
          detail: tr(
            "sdd.step3.d1Detail",
            "Paquetes de trabajo pequeños, aislados y listos para TDD estricto.",
            "Small, isolated work packages ready for strict TDD execution.",
            "Paquets de treball menuts, aïllats i llestos per a TDD estricte."
          ),
        },
        {
          label: tr("sdd.step3.d2Label", "Criterios AC", "Acceptance Criteria", "Criteris AC"),
          detail: tr(
            "sdd.step3.d2Detail",
            "Condiciones Given / When / Then verificables por cada unidad.",
            "Verifiable Given / When / Then conditions for every unit.",
            "Condicions Given / When / Then verificables per a cada unitat."
          ),
        },
        {
          label: tr("sdd.step3.d3Label", "Definition of Done", "Definition of Done", "Definition of Done"),
          detail: tr(
            "sdd.step3.d3Detail",
            "Checklist determinista que bloquea código incompleto o sin cobertura.",
            "Deterministic checklist blocking incomplete or untested code.",
            "Checklist determinista que bloqueja codi incomplet o sense cobertura."
          ),
        },
      ],
    },
    {
      num: "04",
      phase: tr("sdd.step4.phase", "FASE 04", "PHASE 04", "FASE 04"),
      role: "@implementer",
      gate: tr("sdd.step4.gate", "Gate 4 · Harness & Prod", "Gate 4 · Harness & Prod", "Gate 4 · Harness & Prod"),
      title: tr("sdd.step4.title", "TDD & Harness Engineering", "TDD & Harness Engineering", "TDD & Harness Engineering"),
      desc: tr(
        "sdd.step4.desc",
        "Tests Vitest previos, guardarraíles Opengrep y hooks CI automáticos con 0 reverts.",
        "Vitest-first TDD, Opengrep guardrails, and automated CI hooks with 0 reverts.",
        "Tests Vitest previs, guardarraïls Opengrep i hooks CI automàtics amb 0 reverts."
      ),
      artifact: "tests/*.test.ts & src/",
      highlight: tr("sdd.step4.highlight", "0 Reverts auditados", "0 Audited reverts", "0 Reverts auditats"),
      badgeStyle: "bg-emerald-500/10 border-emerald-500/35 text-emerald-700 dark:text-emerald-300",
      nodeStyle: "border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
      deliverables: [
        {
          label: tr("sdd.step4.d1Label", "Ciclo TDD Estricto", "Strict TDD Cycle", "Cicle TDD Estricte"),
          detail: tr(
            "sdd.step4.d1Detail",
            "Red → Green → Refactor con Vitest antes de tocar lógica productiva.",
            "Red → Green → Refactor with Vitest before touching production logic.",
            "Red → Green → Refactor amb Vitest abans de tocar lògica productiva."
          ),
        },
        {
          label: tr("sdd.step4.d2Label", "Guardarraíles Harness", "Harness Guardrails", "Guardarraïls Harness"),
          detail: tr(
            "sdd.step4.d2Detail",
            "Reglas de repo, Opengrep y feedback automático validando cada cambio.",
            "Repository rules, Opengrep, and automated feedback validating every change.",
            "Regles de repo, Opengrep i feedback automàtic validant cada canvi."
          ),
        },
        {
          label: tr("sdd.step4.d3Label", "Entrega Continua", "Continuous Delivery", "Lliurament Continu"),
          detail: tr(
            "sdd.step4.d3Detail",
            "Build verificado y 0 reverts auditados al desplegar en producción.",
            "Verified build and 0 audited reverts upon production deployment.",
            "Build verificat i 0 reverts auditats en desplegar a producció."
          ),
        },
      ],
    },
  ];

  const current = steps[activeStep];

  return (
    <section
      id="sdd"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Editorial Header + Connected Vertical Pipeline Rail */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-foreground">
                {tr("sdd.titlePrefix", "El Código es el ", "Code is the ", "El Codi és el ")}
                <span className="bg-gradient-to-r from-teal-700 via-cyan-600 to-emerald-600 dark:from-teal-300 dark:via-cyan-300 dark:to-emerald-300 bg-clip-text text-transparent">
                  {tr("sdd.titleHighlight", "Resultado Final", "Final Outcome", "Resultat Final")}
                </span>
                {tr("sdd.titleSuffix", ", no el Punto de Partida", ", not the Starting Point", ", no el Punt de Partida")}
              </h2>

              <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-prose">
                {tr(
                  "sdd.subtitle",
                  "Agentes autónomos (Claude Code, Antigravity) guiados por SDD y Harness Engineering (guardarraíles, TDD y feedback continuo) para entregar código 100% verificado.",
                  "Autonomous agents (Claude Code, Antigravity) guided by SDD and Harness Engineering (guardrails, TDD, and feedback loops) for 100% verified code.",
                  "Agents autònoms (Claude Code, Antigravity) guiats per SDD i Harness Engineering (guardarraïls, TDD i feedback continu) per a entregar codi 100% verificat."
                )}
              </p>
            </div>

            {/* Connected Vertical Pipeline Rail */}
            <div
              data-testid="sdd-pipeline-rail"
              className="relative mt-6 space-y-2.5"
            >
              {/* Continuous vertical spine connecting the 4 phase nodes */}
              <div
                aria-hidden="true"
                className="absolute left-[26px] top-6 bottom-6 w-[2px] bg-border/80 pointer-events-none"
              />

              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveStep(idx)}
                    className={`relative w-full min-h-11 flex items-center justify-between gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isActive
                        ? "bg-card/90 border-primary/50 shadow-md"
                        : "bg-card/40 border-border/50 hover:bg-card/70 hover:border-border"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`relative z-10 w-8 h-8 rounded-lg border font-mono text-xs font-bold flex items-center justify-center shrink-0 transition-all ${
                          isActive
                            ? `${step.nodeStyle} shadow-sm scale-105`
                            : "bg-card border-border/70 text-muted-foreground"
                        }`}
                      >
                        {step.num}
                      </span>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs font-mono">
                          <span className={isActive ? "text-primary font-semibold" : "text-muted-foreground"}>
                            {step.phase}
                          </span>
                          <span className="text-muted-foreground/70">·</span>
                          <span className="text-muted-foreground">{step.role}</span>
                        </div>
                        <div
                          className={`text-sm font-bold truncate ${
                            isActive ? "text-foreground" : "text-foreground/80"
                          }`}
                        >
                          {step.title}
                        </div>
                      </div>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive ? "text-primary translate-x-0.5" : "text-muted-foreground/60"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Adaptive Architectural Blueprint Sheet */}
          <div className="lg:col-span-7 flex">
            <div
              data-testid="sdd-blueprint-sheet"
              className="w-full bg-card/85 backdrop-blur-md border border-border/80 rounded-2xl shadow-xl overflow-hidden flex flex-col justify-between text-left relative"
            >
              {/* Subtle architectural watermark phase number */}
              <span
                aria-hidden="true"
                className="text-6xl sm:text-7xl font-black font-mono text-primary/10 select-none pointer-events-none absolute top-4 right-5 leading-none"
              >
                {current.num}
              </span>

              <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between gap-5 relative z-10">
                {/* Subtle Blueprint Doc Header Label */}
                <div className="space-y-2.5 pr-14">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold text-primary tracking-wider uppercase">
                    <Terminal className="w-3.5 h-3.5 shrink-0" />
                    <span>{tr("sdd.tag", "SDD & HARNESS ENGINEERING", "SDD & HARNESS ENGINEERING", "SDD & HARNESS ENGINEERING")}</span>
                  </div>

                  {/* Sheet Header Metadata Row */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/25 text-primary font-mono text-xs font-semibold">
                      <Compass className="w-3.5 h-3.5 shrink-0" />
                      <span>{current.phase} · {current.role}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-background/80 border border-border/70 text-foreground font-mono text-xs">
                      <FileCode2 className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>{current.artifact}</span>
                    </span>

                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full border font-mono text-xs font-semibold ${current.badgeStyle}`}
                    >
                      {current.gate}
                    </span>
                  </div>
                </div>

                {/* Animated Active Phase Content & Hairline-Divided Deliverables */}
                <motion.div
                  key={current.num}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-foreground">
                      {current.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed max-w-prose">
                      {current.desc}
                    </p>
                  </div>

                  {/* 3 Hairline-Divided Deliverable Rows (no nested card boxes) */}
                  <div className="divide-y divide-border/50 border-t border-border/50 pt-2">
                    {current.deliverables.map((item) => (
                      <div
                        key={item.label}
                        className="py-2.5 first:pt-1 last:pb-0 flex items-start gap-3"
                      >
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="text-xs font-mono font-bold text-foreground">
                            {item.label}
                          </div>
                          <div className="text-xs text-muted-foreground leading-relaxed mt-0.5 max-w-prose">
                            {item.detail}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Minimal Blueprint Status Strip */}
                <div className="pt-3 border-t border-border/50 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-semibold">
                      <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{current.highlight}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {tr("sdd.guardrailsOn", "Guardarraíles Harness: ON", "Harness Guardrails: ON", "Guardarraïls Harness: ON")}
                      </span>
                    </span>
                  </div>

                  <span className="text-muted-foreground font-semibold">
                    {current.num} / 04
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Verification Strip */}
        <div className="mt-8 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs font-mono text-muted-foreground max-w-2xl">
            <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
            <span>
              {tr(
                "sdd.builtWithMeta",
                "100% IA Agéntica (Claude Code + Antigravity) · TDD & Harness Engineering · 0 Alucinaciones · GitHub Pages",
                "100% Agentic AI (Claude Code + Antigravity) · TDD & Harness Engineering · 0 Hallucinations · GitHub Pages",
                "100% IA Agèntica (Claude Code + Antigravity) · TDD & Harness Engineering · 0 Al·lucinacions · GitHub Pages"
              )}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={isModalOpen}
              className="min-h-11 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-semibold bg-card border border-border/80 hover:border-primary/50 text-foreground hover:text-primary transition-all shadow-sm cursor-pointer"
            >
              <Info className="w-4 h-4 text-primary shrink-0" />
              <span>{tr("aiCallout.infoBtn", "Cómo se hizo (SDD + Harness)", "How it was built (SDD + Harness)", "Com es va fer (SDD + Harness)")}</span>
            </button>

            <a
              href="https://github.com/laralbir/carloslara-portfolio/tree/main/specs"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl font-mono text-xs font-semibold bg-gradient-to-r from-teal-700 to-cyan-700 hover:from-teal-600 hover:to-cyan-600 dark:from-primary dark:to-cyan-400 text-primary-foreground shadow-md transition-all"
            >
              <span>{tr("sdd.banner.btn", "Ver Specs en GitHub", "View Specs on GitHub", "Veure Specs a GitHub")}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>

      {/* SDD 4-Phase Process Modal */}
      <AccessibleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        titleId="sdd-modal-title"
        maxWidthClass="max-w-2xl"
        panelClassName="p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
      >
        <div className="text-left">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-border/50">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                <Terminal className="w-5 h-5" />
              </div>
              <h3 id="sdd-modal-title" className="text-lg sm:text-xl font-bold text-foreground">
                {tr(
                  "aiCallout.modalTitle",
                  "Cómo se parió esta web con IA, SDD & Harness Engineering",
                  "How this site was built with AI, SDD & Harness Engineering",
                  "Com s'ha parit aquest web amb IA, SDD & Harness Engineering"
                )}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer shrink-0"
              aria-label={tr("projects.modalCloseAria", "Cerrar modal", "Close modal", "Tancar modal")}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-prose">
            {tr(
              "aiCallout.modalDesc",
              "Con Spec-Driven Development (SDD) y Harness Engineering, el código no es el punto de partida: es el resultado verificado de especificaciones claras, guardarraíles automáticos y feedback continuo.",
              "With Spec-Driven Development (SDD) and Harness Engineering, code is never the starting point: it is the verified output of clear specifications, automated guardrails, and continuous feedback.",
              "Amb Spec-Driven Development (SDD) i Harness Engineering, el codi no és el punt de partida: és el resultat verificat d'especificacions clares, guardarraïls automàtics i feedback continu."
            )}
          </p>

          <div className="mt-5 divide-y divide-border/50 border-t border-border/50 font-mono text-xs">
            <div className="py-3 text-foreground">
              <span className="font-bold text-primary mr-1.5">[{steps[0].phase}]</span>
              {tr("aiCallout.modalStep1", "01. Análisis: Quién soy, números reales sin humo, qué busco y especificaciones claras.", "01. Analysis: Who I am, real numbers (no fluff), target goals, and functional specs.")}
            </div>
            <div className="py-3 text-foreground">
              <span className="font-bold text-cyan-700 dark:text-cyan-400 mr-1.5">[{steps[1].phase}]</span>
              {tr("aiCallout.modalStep2", "02. Plan: Arquitectura técnica, i18n, estilos sin librerías pesadas y despliegue continuo en GitHub Pages.", "02. Plan: Technical architecture, i18n, zero-runtime CSS theme system, and continuous deployment on GitHub Pages.")}
            </div>
            <div className="py-3 text-foreground">
              <span className="font-bold text-amber-700 dark:text-amber-400 mr-1.5">[{steps[2].phase}]</span>
              {tr("aiCallout.modalStep3", "03. Task: Despiece en tareas pequeñas con Definition of Done (DoD) estricto.", "03. Task: Atomic task breakdown with strict Definition of Done (DoD).")}
            </div>
            <div className="py-3 text-foreground">
              <span className="font-bold text-emerald-700 dark:text-emerald-400 mr-1.5">[{steps[3].phase}]</span>
              {tr("aiCallout.modalStep4", "04. Implement & Harness: TDD estricto, guardarraíles Opengrep, 100/100 Lighthouse y push continuo.", "04. Implement & Harness: Strict TDD, Opengrep guardrails, 100/100 Lighthouse, and continuous push.")}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-border/50 flex justify-end">
            <a
              href="https://github.com/laralbir/carloslara-portfolio/tree/main/specs"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-gradient-to-r from-teal-700 to-cyan-700 hover:from-teal-600 hover:to-cyan-600 dark:from-primary dark:to-cyan-400 text-primary-foreground shadow-md transition-all"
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
