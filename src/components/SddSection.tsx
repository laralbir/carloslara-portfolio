import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  CheckCircle,
  FileCode2,
  Terminal,
  ChevronRight,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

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
  previewLines: string[];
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
      badgeStyle: "bg-teal-500/15 border-teal-500/40 text-teal-300",
      nodeStyle: "border-teal-500/60 bg-teal-500/15 text-teal-600 dark:text-teal-300",
      previewLines: [
        "# SPEC-01 · Scope & Audited Metrics",
        "status: APPROVED ✓",
        "goal: 'Eliminar ambigüedad antes de picar código'",
        "contracts: ['KPIs reales', 'Restricciones SLA', 'Edge cases']",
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
      badgeStyle: "bg-cyan-500/15 border-cyan-500/40 text-cyan-300",
      nodeStyle: "border-cyan-500/60 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300",
      previewLines: [
        "# PLAN-01 · Architecture & ADR Contract",
        "pattern: 'Event-Driven + Hexagonal Architecture'",
        "boundaries: ['Domain puro', 'Ports & Adapters', 'i18n parity']",
        "gate_2: PASSED ✓",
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
      badgeStyle: "bg-amber-500/15 border-amber-500/40 text-amber-300",
      nodeStyle: "border-amber-500/60 bg-amber-500/15 text-amber-600 dark:text-amber-300",
      previewLines: [
        "# TASK-01 · Atomic Slices & DoD",
        "slices: 'Atómicas, aisladas y testables'",
        "criteria: ['Given / When / Then', 'TDD Red -> Green']",
        "gate_3: READY_FOR_TDD ✓",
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
      badgeStyle: "bg-emerald-500/15 border-emerald-500/40 text-emerald-300",
      nodeStyle: "border-emerald-500/60 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
      previewLines: [
        "await harness.verify({",
        "  tdd: 'Red -> Green -> Refactor',",
        "  guardrails: ['Vitest', 'Opengrep', 'CI'],",
        "  reverts: 0",
        "});",
      ],
    },
  ];

  const current = steps[activeStep];

  return (
    <section
      id="sdd"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 relative z-10 overflow-hidden"
    >
      {/* Subtle architectural backdrop glow */}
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

          {/* Right Column: Always-Dark Spec & Harness Inspector Console */}
          <div className="lg:col-span-7 flex">
            <div
              data-testid="sdd-harness-inspector"
              className="dark w-full bg-slate-950/95 border border-slate-800/90 rounded-2xl shadow-2xl overflow-hidden flex flex-col justify-between text-left"
            >
              {/* Console Header Bar */}
              <div className="px-4 sm:px-5 py-3 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex items-center gap-1.5 mr-1 shrink-0" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <FileCode2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="font-mono text-xs text-slate-200 truncate">
                    {current.artifact}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full border font-mono text-[11px] font-semibold shrink-0 ${current.badgeStyle}`}
                >
                  {current.gate}
                </span>
              </div>

              {/* Animated Inspector Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                <motion.div
                  key={current.num}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
                      <span>{current.phase}</span>
                      <span className="text-slate-600">/</span>
                      <span className="text-slate-400">{current.role}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-100">
                      {current.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {current.desc}
                    </p>
                  </div>

                  {/* Live Spec / Harness Code Preview */}
                  <pre className="rounded-xl bg-slate-900/90 border border-slate-800 p-4 font-mono text-xs leading-relaxed text-slate-200 overflow-x-auto">
                    <code>
                      {current.previewLines.map((line, i) => (
                        <span key={i} className="block">
                          {line.startsWith("#") ? (
                            <span className="text-cyan-400">{line}</span>
                          ) : line.includes("✓") || line.includes("reverts: 0") ? (
                            <span className="text-emerald-400">{line}</span>
                          ) : (
                            line
                          )}
                        </span>
                      ))}
                    </code>
                  </pre>
                </motion.div>

                {/* Minimal Console Status Footer */}
                <div className="pt-3 border-t border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-semibold">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>{current.highlight}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-slate-300">
                      <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Harness Guardrails: ON</span>
                    </span>
                  </div>

                  <span className="text-slate-400 font-semibold">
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
