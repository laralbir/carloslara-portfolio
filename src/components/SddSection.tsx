import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GitPullRequest,
  ShieldCheck,
  CheckCircle,
  FileCode2,
  Terminal,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Layers,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const SddSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      phase: t("sdd.step1.phase") || "FASE 01",
      role: "@analyst",
      gate: t("sdd.step1.gate") || "Gate 1 · Análisis",
      title: t("sdd.step1.title") || "Elicitación de Requisitos",
      desc:
        t("sdd.step1.desc") ||
        "Objetivos de negocio, métricas auditadas y casos de uso antes de escribir código.",
      artifact: "specs/01-analisis/SPEC-01.md",
      highlight: t("sdd.step1.highlight") || "Cero ambigüedad",
    },
    {
      phase: t("sdd.step2.phase") || "FASE 02",
      role: "@planner",
      gate: t("sdd.step2.gate") || "Gate 2 · Arquitectura",
      title: t("sdd.step2.title") || "Diseño Técnico & ADRs",
      desc:
        t("sdd.step2.desc") ||
        "Patrones limpios (EDA, Hexagonal), interfaces y stack justificado sin improvisar.",
      artifact: "specs/02-plan/PLAN-01.md",
      highlight: t("sdd.step2.highlight") || "ADRs documentadas",
    },
    {
      phase: t("sdd.step3.phase") || "FASE 03",
      role: "@tasker",
      gate: t("sdd.step3.gate") || "Gate 3 · Backlog Atómico",
      title: t("sdd.step3.title") || "Tareas Atómicas & DoD",
      desc:
        t("sdd.step3.desc") ||
        "Despiece en tareas independientes con Criterios de Aceptación y DoD verificable.",
      artifact: "specs/03-task/TASK-01.md",
      highlight: t("sdd.step3.highlight") || "DoD verificable",
    },
    {
      phase: t("sdd.step4.phase") || "FASE 04",
      role: "@implementer",
      gate: t("sdd.step4.gate") || "Gate 4 · Harness & Prod ⚡",
      title: t("sdd.step4.title") || "TDD & Harness Engineering",
      desc:
        t("sdd.step4.desc") ||
        "Tests Vitest previos, guardarraíles Opengrep y hooks CI automáticos con 0 reverts.",
      artifact: "tests/*.test.ts & src/",
      highlight: t("sdd.step4.highlight") || "0 Reverts auditados",
    },
  ];

  return (
    <section id="sdd" className="py-12 sm:py-14 px-4 sm:px-6 lg:px-8 relative z-10 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>{t("sdd.tag") || "SDD & HARNESS ENGINEERING"}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
            {t("sdd.titlePrefix") || "El Código es el "}
            <span className="bg-gradient-to-r from-primary via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              {t("sdd.titleHighlight") || "Resultado Final"}
            </span>
            {t("sdd.titleSuffix") || ", no el Punto de Partida"}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {t("sdd.subtitle") ||
              "Agentes autónomos (Claude Code, Antigravity) guiados por SDD y Harness Engineering (guardarraíles, TDD y feedback continuo) para entregar código 100% verificado."}
          </p>
        </div>

        {/* 4 Phase Stepper Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer text-left relative overflow-hidden ${
                activeStep === idx
                  ? "bg-card/90 border-primary shadow-xl shadow-primary/10"
                  : "bg-card/40 border-border/60 hover:border-primary/40"
              }`}
              whileHover={{ y: -2 }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/10 text-primary font-semibold">
                  {step.phase}
                </span>
                <span className="text-[11px] font-mono text-muted-foreground">
                  {step.role}
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-bold text-foreground mb-1.5">
                {step.title}
              </h3>

              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                {step.desc}
              </p>

              <div className="pt-2.5 border-t border-border/40 flex items-center justify-between text-[11px] font-mono">
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  <span>{step.highlight}</span>
                </span>
                <ChevronRight
                  className={`w-4 h-4 transition-transform ${
                    activeStep === idx ? "text-primary translate-x-1" : "text-muted-foreground"
                  }`}
                />
              </div>

              {activeStep === idx && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-cyan-400" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Active Phase Slim Reference Bar */}
        <div className="px-4 py-3 rounded-xl bg-card/80 border border-primary/30 backdrop-blur-md shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left w-full">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20 text-primary shrink-0">
              <FileCode2 className="w-4 h-4" />
            </div>
            <div className="overflow-hidden min-w-0">
              <div className="text-[11px] font-mono text-primary font-semibold truncate">
                {steps[activeStep].gate} · <span className="text-foreground">{steps[activeStep].artifact}</span>
              </div>
              <p className="text-xs text-muted-foreground truncate">
                {t("sdd.banner.desc") ||
                  "Specs, guardarraíles y contexto viven versionados en Git para trazabilidad total."}
              </p>
            </div>
          </div>

          <a
            href="https://github.com/laralbir/carloslara-portfolio/tree/main/specs"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-semibold font-mono bg-primary text-primary-foreground hover:bg-primary/90 transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-md cursor-pointer shrink-0"
          >
            <span>{t("sdd.banner.btn") || "Ver Specs en GitHub"}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
