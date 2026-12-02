import React from "react";
import {
  Server,
  Bot,
  Database,
  Cloud,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface CoreSkillCategory {
  id: string;
  icon: React.ReactNode;
  titleKey: string;
  tagKey: string;
  summaryKey: string;
  primaryPills: string[];
  secondaryPills: string[];
}

export const SkillsSection: React.FC = () => {
  const { t } = useLanguage();

  const coreCategories: CoreSkillCategory[] = [
    {
      id: "ai",
      icon: <Bot className="w-5 h-5 text-primary" />,
      titleKey: "skills.catAi",
      tagKey: "skills.tagAi",
      summaryKey: "skills.summaryAi",
      primaryPills: [
        "Claude Code CLI",
        "Harness Engineering",
        "Spec-Driven Development (SDD)",
        "Model Context Protocol (MCP)",
        "Google Antigravity",
      ],
      secondaryPills: ["TDD (Vitest)", "Opengrep Guardrails", "AI Code Review"],
    },
    {
      id: "backend",
      icon: <Server className="w-5 h-5 text-cyan-400" />,
      titleKey: "skills.catArch",
      tagKey: "skills.tagArch",
      summaryKey: "skills.summaryArch",
      primaryPills: [
        "Node.js & TypeScript",
        "AWS SQS & SNS (Fan-out / DLQ)",
        "Arquitectura Hexagonal & DDD",
        "APIs RESTful",
      ],
      secondaryPills: ["Idempotencia", "Microservicios", "PHP Moderno"],
    },
    {
      id: "data",
      icon: <Database className="w-5 h-5 text-indigo-400" />,
      titleKey: "skills.catData",
      tagKey: "skills.tagData",
      summaryKey: "skills.summaryData",
      primaryPills: [
        "PostgreSQL & SQL Avanzado",
        "MongoDB (Sharding & Agregación)",
        "Microsoft SQL Server",
        "Redis (Caching & Locks)",
      ],
      secondaryPills: ["Index Tuning", "Transacciones ACID", "Pub/Sub"],
    },
    {
      id: "cloud",
      icon: <Cloud className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      titleKey: "skills.catCloud",
      tagKey: "skills.tagCloud",
      summaryKey: "skills.summaryCloud",
      primaryPills: [
        "AWS Cloud (EC2, S3, IAM, SQS)",
        "GitHub Actions & Pages",
        "Docker & Contenedores",
        "CI/CD Automatizado & Vitest",
      ],
      secondaryPills: ["Linux / Ubuntu", "0 Reverts Culture"],
    },
  ];

  return (
    <section id="skills" className="py-12 sm:py-14 px-4 sm:px-6 lg:px-8 relative z-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t("skills.tag") || "ARSENAL TECNOLÓGICO"}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
            {t("skills.title") || "Competencias Técnicas Clave"}
            <span className="block bg-gradient-to-r from-primary via-cyan-400 to-emerald-400 bg-clip-text text-transparent mt-0.5">
              {t("skills.titleHighlight") || "Herramientas de Maestría"}
            </span>
          </h2>

          <p className="mt-2.5 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {t("skills.subtitle") ||
              "Stack esencial forjado en 20+ años de arquitecturas críticas e ingeniería agéntica."}
          </p>
        </div>

        {/* 2x2 Compact Grid of Core Mastery Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {coreCategories.map((cat) => (
            <div
              key={cat.id}
              className="p-4 sm:p-5 rounded-2xl bg-card/70 border border-border/80 backdrop-blur-md hover:border-primary/50 transition-all card-hover flex flex-col justify-between text-left shadow-lg group"
            >
              <div>
                {/* Header Tag with Icon */}
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="p-2 rounded-xl bg-primary/10 border border-primary/20 shrink-0">
                    {cat.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold block">
                      {t(cat.tagKey) || cat.id}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {t(cat.titleKey)}
                    </h3>
                  </div>
                </div>

                {/* Synthesis summary */}
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-3.5">
                  {t(cat.summaryKey)}
                </p>
              </div>

              {/* Unified Compact Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5">
                {cat.primaryPills.map((pill) => (
                  <span
                    key={pill}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-primary/10 border border-primary/25 text-foreground hover:border-primary/50 transition-all"
                  >
                    {pill}
                  </span>
                ))}
                {cat.secondaryPills.map((pill) => (
                  <span
                    key={pill}
                    className="px-2 py-1 rounded-lg text-[11px] font-mono bg-background/80 border border-border/50 text-muted-foreground"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
