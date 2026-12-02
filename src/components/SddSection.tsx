import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  CheckCircle,
  FileCode2,
  Terminal,
  ChevronRight,
  Compass,
} from "lucide-react";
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
  topAccent: string;
  badgeStyle: string;
  nodeStyle: string;
  deliverables: DeliverableRow[];
}

export const SddSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);

  const steps: PhaseStep[] = [
    {
      num: "01",
      phase: t("sdd.step1.phase") || "FASE 01",
      role: "@analyst",
      gate: t("sdd.step1.gate") || "Gate 1 · Análisis",
      title: t("sdd.step1.title") || "Elicitación de Requisitos",
      desc:
        t("sdd.step1.desc") ||
        "Objetivos de negocio, métricas auditadas y casos de uso antes de escribir código.",
      artifact: "specs/01-analisis/SPEC-01.md",
      highlight: t("sdd.step1.highlight") || "Cero ambigüedad",
      topAccent: "from-teal-500 to-cyan-400",
      badgeStyle: "bg-teal-500/10 border-teal-500/35 text-teal-700 dark:text-teal-300",
      nodeStyle: "border-teal-500/60 bg-teal-500/15 text-teal-700 dark:text-teal-300",
      deliverables: [
        {
          label: "Alcance & Métricas",
          detail: "KPIs auditados y límites operativos explícitos antes de diseñar.",
        },
        {
          label: "Contratos de Dominio",
          detail: "Casos de uso y restricciones SLA documentadas sin ambigüedad.",
        },
        {
          label: "Criterio de Salida",
          detail: "Especificación aprobada y validada antes de pasar a arquitectura.",
        },
      ],
    },
    {
      num: "02",
      phase: t("sdd.step2.phase") || "FASE 02",
      role: "@planner",
      gate: t("sdd.step2.gate") || "Gate 2 · Arquitectura",
      title: t("sdd.step2.title") || "Diseño Técnico & ADRs",
      desc:
        t("sdd.step2.desc") ||
        "Patrones limpios (EDA, Hexagonal), interfaces y stack justificado sin improvisar.",
      artifact: "specs/02-plan/PLAN-01.md",
      highlight: t("sdd.step2.highlight") || "ADRs documentadas",
      topAccent: "from-cyan-500 to-blue-400",
      badgeStyle: "bg-cyan-500/10 border-cyan-500/35 text-cyan-700 dark:text-cyan-300",
      nodeStyle: "border-cyan-500/60 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300",
      deliverables: [
        {
          label: "Arquitectura",
          detail: "Patrones Event-Driven y Hexagonal desacoplados con límites claros.",
        },
        {
          label: "Decisiones ADR",
          detail: "Stack y compromisos técnicos justificados y versionados en el repo.",
        },
        {
          label: "Contratos & i18n",
          detail: "Interfaces tipadas y paridad garantizada antes del reparto de tareas.",
        },
      ],
    },
    {
      num: "03",
      phase: t("sdd.step3.phase") || "FASE 03",
      role: "@tasker",
      gate: t("sdd.step3.gate") || "Gate 3 · Backlog Atómico",
      title: t("sdd.step3.title") || "Tareas Atómicas & DoD",
      desc:
        t("sdd.step3.desc") ||
        "Despiece en tareas independientes con Criterios de Aceptación y DoD verificable.",
      artifact: "specs/03-task/TASK-01.md",
      highlight: t("sdd.step3.highlight") || "DoD verificable",
      topAccent: "from-amber-500 to-orange-400",
      badgeStyle: "bg-amber-500/10 border-amber-500/35 text-amber-700 dark:text-amber-300",
      nodeStyle: "border-amber-500/60 bg-amber-500/15 text-amber-700 dark:text-amber-300",
      deliverables: [
        {
          label: "Vertical Slices",
          detail: "Paquetes de trabajo pequeños, aislados y listos para TDD estricto.",
        },
        {
          label: "Criterios AC",
          detail: "Condiciones Given / When / Then verificables por cada unidad.",
        },
        {
          label: "Definition of Done",
          detail: "Checklist determinista que bloquea código incompleto o sin cobertura.",
        },
      ],
    },
    {
      num: "04",
      phase: t("sdd.step4.phase") || "FASE 04",
      role: "@implementer",
      gate: t("sdd.step4.gate") || "Gate 4 · Harness & Prod ⚡",
      title: t("sdd.step4.title") || "TDD & Harness Engineering",
      desc:
        t("sdd.step4.desc") ||
        "Tests Vitest previos, guardarraíles Opengrep y hooks CI automáticos con 0 reverts.",
      artifact: "tests/*.test.ts & src/",
      highlight: t("sdd.step4.highlight") || "0 Reverts auditados",
      topAccent: "from-emerald-500 to-teal-400",
      badgeStyle: "bg-emerald-500/10 border-emerald-500/35 text-emerald-700 dark:text-emerald-300",
      nodeStyle: "border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
      deliverables: [
        {
          label: "Ciclo TDD Estricto",
          detail: "Red → Green → Refactor con Vitest antes de tocar lógica productiva.",
        },
        {
          label: "Guardarraíles Harness",
          detail: "Reglas de repo, Opengrep y feedback automático validando cada cambio.",
        },
        {
          label: "Entrega Continua",
          detail: "Build verificado y 0 reverts auditados al desplegar en producción.",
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
          {/* Left Column: Compact Editorial Header + Connected Vertical Pipeline Rail */}
          <div className="lg:col-span-5 flex flex-col justify-between text-left">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-700 dark:text-cyan-400 text-xs font-mono font-semibold mb-3">
                <Terminal className="w-3.5 h-3.5" />
                <span>{t("sdd.tag") || "SDD & HARNESS ENGINEERING"}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-foreground">
                {t("sdd.titlePrefix") || "El Código es el "}
                <span className="bg-gradient-to-r from-primary via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  {t("sdd.titleHighlight") || "Resultado Final"}
                </span>
                {t("sdd.titleSuffix") || ", no el Punto de Partida"}
              </h2>

              <p className="mt-2.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {t("sdd.subtitle") ||
                  "Agentes autónomos (Claude Code, Antigravity) guiados por SDD y Harness Engineering (guardarraíles, TDD y feedback continuo) para entregar código 100% verificado."}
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
                className="absolute left-[26px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-primary via-cyan-400 to-emerald-400 opacity-35 pointer-events-none"
              />

              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveStep(idx)}
                    className={`relative w-full flex items-center justify-between gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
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
                        <div className="flex items-center gap-2 text-[10px] font-mono">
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

          {/* Right Column: Adaptive Architectural Blueprint Sheet (distinct from Hero terminal) */}
          <div className="lg:col-span-7 flex">
            <div
              data-testid="sdd-blueprint-sheet"
              className="w-full bg-card/85 backdrop-blur-md border border-border/80 rounded-2xl shadow-xl overflow-hidden flex flex-col justify-between text-left relative"
            >
              {/* Top phase accent gradient bar */}
              <div className={`h-1 w-full bg-gradient-to-r ${current.topAccent}`} />

              {/* Subtle architectural watermark phase number */}
              <span
                aria-hidden="true"
                className="text-6xl sm:text-7xl font-black font-mono text-primary/10 select-none pointer-events-none absolute top-4 right-5 leading-none"
              >
                {current.num}
              </span>

              <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between gap-5 relative z-10">
                {/* Sheet Header Metadata Row */}
                <div className="flex flex-wrap items-center gap-2 pr-14">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/25 text-primary font-mono text-[11px] font-semibold">
                    <Compass className="w-3.5 h-3.5" />
                    <span>{current.phase} · {current.role}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-background/80 border border-border/70 text-foreground font-mono text-[11px]">
                    <FileCode2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>{current.artifact}</span>
                  </span>

                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full border font-mono text-[11px] font-semibold ${current.badgeStyle}`}
                  >
                    {current.gate}
                  </span>
                </div>

                {/* Animated Active Phase Content & Structured Deliverables */}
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
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                      {current.desc}
                    </p>
                  </div>

                  {/* 3 Structured Deliverable / Contract Rows */}
                  <div className="space-y-2.5">
                    {current.deliverables.map((item) => (
                      <div
                        key={item.label}
                        className="p-3 rounded-xl bg-background/70 border border-border/60 flex items-start gap-3"
                      >
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="text-xs font-mono font-bold text-foreground">
                            {item.label}
                          </div>
                          <div className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                            {item.detail}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Minimal Blueprint Status Strip */}
                <div className="pt-3 border-t border-border/50 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-semibold">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>{current.highlight}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Harness Guardrails: ON</span>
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
      </div>
    </section>
  );
};
