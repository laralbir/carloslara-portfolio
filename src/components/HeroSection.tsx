import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  TrendingUp,
  Award,
  Zap,
  Code,
  Mail,
  FileText,
  Terminal,
  Maximize2,
  RotateCcw,
  MapPin,
  Gamepad2,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { AccessibleModal } from "./ui/AccessibleModal";

const ZxSpectrumArcade = React.lazy(() =>
  import("./ZxSpectrumArcade").then((m) => ({ default: m.ZxSpectrumArcade }))
);

type TraceTabId = "mcp" | "eda" | "sdd";

interface TraceTabConfig {
  id: TraceTabId;
  label: string;
  title: string;
  lines: string[];
}

const TRACE_TABS: TraceTabConfig[] = [
  {
    id: "mcp",
    label: "mcp.trace",
    title: "warules-mcp · stdio",
    lines: [
      "import { AgenticArchitect } from '@carlos/core';",
      "",
      "await mcpServer.connect('diagnostics-25-tools');",
      "const result = await warulesMcp.query({",
      "  tool: 'search_rules',",
      "  corpus: 'WA + RFETA (785 official docs)',",
      "  engine: 'SQLite FTS5 + ES<->EN glossary',",
      "  latencyMs: 18.4,",
      "});",
      "",
      "// ✓ 25+ read-only MongoDB & SQL Server diagnostic tools",
      "// ✓ 0 secrets in context · Guardrails active",
    ],
  },
  {
    id: "eda",
    label: "eda.sqs",
    title: "aws-eda-pipeline.ts",
    lines: [
      "import { EventBridge, SqsFifo } from '@carlos/aws';",
      "",
      "await sqsFifo.publish({",
      "  channel: 'OTA_SYNC_MISSION_CRITICAL',",
      "  idempotencyKey: 'res_98412_v4',",
      "  dlqPolicy: 'zero-event-loss',",
      "  sla: '99.99%',",
      "});",
      "",
      "// ✓ Circuit breaker CLOSED · p99 42ms under peak load",
      "// ✓ 20+ years distributed systems in real production",
    ],
  },
  {
    id: "sdd",
    label: "sdd.gate",
    title: "sdd-harness-verify.ts",
    lines: [
      "import { SpecGate, Harness } from '@carlos/sdd';",
      "",
      "await SpecGate.verifyAll([",
      "  'Gate 1: 01-analisis SPEC approved',",
      "  'Gate 2: 02-plan ADRs & contracts locked',",
      "  'Gate 3: 03-task atomic DoD verified',",
      "  'Gate 4: Vitest TDD + Opengrep 100% PASS',",
      "]);",
      "",
      "console.log('⚡ Velocity: 10x · Audited Reverts: 0');",
    ],
  },
];

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeTrace, setActiveTrace] = useState<TraceTabId>("mcp");
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [currentFactIndex, setCurrentFactIndex] = useState(0);
  const [isArcadeMode, setIsArcadeMode] = useState(false);
  const [arcadeInitialGame, setArcadeInitialGame] = useState<"invaders" | "arkanoid" | "enduro">("invaders");
  const [portraitTilt, setPortraitTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 30 });

  const handlePortraitMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setPortraitTilt({
      rotateX: (0.5 - y) * 12,
      rotateY: (x - 0.5) * 12,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const resetPortraitTilt = () => {
    setPortraitTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 30 });
  };

  const factKeys = ["archery", "moto", "hifi", "ai", "origins"] as const;

  // Listen for DevTools console easter egg command: window.zxSpectrum('invaders' | 'arkanoid')
  useEffect(() => {
    const handleLaunchZx = (e: Event) => {
      const customEvent = e as CustomEvent<{ game?: "invaders" | "arkanoid" | "enduro" }>;
      if (customEvent.detail?.game === "arkanoid") {
        setArcadeInitialGame("arkanoid");
      } else if (customEvent.detail?.game === "enduro") {
        setArcadeInitialGame("enduro");
      } else {
        setArcadeInitialGame("invaders");
      }
      setIsArcadeMode(true);
    };
    window.addEventListener("launch-zx-spectrum", handleLaunchZx);
    return () => window.removeEventListener("launch-zx-spectrum", handleLaunchZx);
  }, []);

  const achievements = [
    {
      number: "20+",
      label: t("hero.metricYears") || "Años en Producción",
      icon: <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />,
    },
    {
      number: "10x",
      label: t("hero.metricVelocity") || "Velocidad de Desarrollo",
      icon: <TrendingUp className="h-4 w-4 text-cyan-700 dark:text-cyan-400 shrink-0" />,
    },
    {
      number: "0",
      label: t("hero.metricReverts") || "Reverts Auditados",
      icon: <Award className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0" />,
    },
    {
      number: "99.99%",
      label: t("hero.metricUptime") || "Disponibilidad SLA",
      icon: <Zap className="h-4 w-4 text-primary shrink-0" />,
    },
  ];

  const currentTab = TRACE_TABS.find((tab) => tab.id === activeTrace) || TRACE_TABS[0];

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-transparent via-background/25 to-primary/5 py-5 lg:py-8"
    >
      {/* Subtle Ambient Aurora Glow Overlays */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-12 left-10 w-72 h-72 rounded-full bg-teal-300/18 dark:bg-primary/10 blur-[110px]" />
        <div className="absolute bottom-12 right-10 w-72 h-72 rounded-full bg-cyan-300/16 dark:bg-cyan-500/10 blur-[110px]" />
      </div>

      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8 lg:gap-10">
          {/* Left Column: Bio, Compact KPI Cards & CTAs */}
          <motion.div
            className="flex-1 lg:flex-[1.15] text-center lg:text-left max-w-2xl mx-auto lg:mx-0"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono mb-4 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              <span>{t("hero.badge") || "Buscando mi próximo gran reto · Senior / Staff / Tech Lead"}</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">
              <span className="block text-foreground">{t("hero.titlePrefix") || "Carlos Lara Albir"}</span>
              <span className="block bg-gradient-to-r from-teal-700 via-cyan-600 to-emerald-600 dark:from-teal-300 dark:via-cyan-300 dark:to-emerald-300 bg-clip-text text-transparent mt-1.5">
                Agentic Engineer
              </span>
              <span className="block text-2xl sm:text-3xl md:text-4xl font-semibold text-muted-foreground mt-1">
                &amp; Senior Backend Architect
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-muted-foreground mt-6 leading-relaxed max-w-2xl">
              {t("hero.subtitle") ||
                "Más de 20 años diseñando arquitecturas distribuidas de alta concurrencia que no se caen con tráfico real. Hoy multiplico esa experiencia con ingeniería agéntica e IA: Claude Code en la terminal, servidores MCP propios y Spec-Driven Development estricto."}
            </p>

            {/* Compact Architectural KPI Metric Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-4">
              {achievements.map((item, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-card/80 border border-border/70 shadow-sm text-center lg:text-left"
                >
                  <div className="flex items-center justify-center lg:justify-start gap-1.5">
                    {item.icon}
                    <span className="text-lg sm:text-xl font-bold font-mono text-foreground">
                      {item.number}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-muted-foreground mt-0.5 leading-snug">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons (single horizontal row on sm+) */}
            <div className="flex flex-col sm:flex-row sm:flex-nowrap gap-2.5 justify-center lg:justify-start">
              <a
                href="#projects"
                className="px-4 py-2.5 rounded-xl font-semibold bg-gradient-to-r from-teal-700 to-cyan-700 hover:from-teal-600 hover:to-cyan-600 dark:from-primary dark:to-cyan-400 text-primary-foreground shadow-lg shadow-teal-700/20 hover:scale-[1.01] active:scale-[0.99] transition-all text-sm whitespace-nowrap flex items-center justify-center gap-2 cursor-pointer"
              >
                <Code className="h-4 w-4 shrink-0" />
                <span>{t("hero.ctaProjects") || "Ver Proyectos"}</span>
              </a>

              <a
                href="#contact"
                className="px-4 py-2.5 rounded-xl font-semibold bg-card/90 dark:bg-card/70 backdrop-blur-md border border-primary/50 text-foreground hover:border-primary hover:text-primary hover:bg-primary/5 hover:scale-[1.01] active:scale-[0.99] shadow-sm transition-all text-sm whitespace-nowrap flex items-center justify-center gap-2 cursor-pointer"
              >
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <span>{t("hero.ctaContact") || "¿Hablamos?"}</span>
              </a>

              <a
                href="/cv.md"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl font-semibold bg-card/90 dark:bg-card/70 backdrop-blur-md border border-slate-300 dark:border-border text-foreground hover:border-primary/60 hover:text-primary hover:scale-[1.01] active:scale-[0.99] shadow-sm transition-all text-sm whitespace-nowrap flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText className="h-4 w-4 text-primary shrink-0" />
                <span>{t("hero.ctaCv") || "CV (Markdown) ↗"}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Full-Width Horizontal Executive Portrait Card + Sleek Diagnostic Console */}
          <motion.div
            className="flex-1 w-full max-w-xl flex flex-col gap-3.5 mx-auto lg:mx-0"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Full-Width Horizontal Executive Portrait Card (aligned flush with terminal below) */}
            <div
              data-testid="hero-portrait-card"
              onMouseMove={handlePortraitMouseMove}
              onMouseLeave={resetPortraitTilt}
              style={{
                transform: `perspective(1100px) rotateX(${portraitTilt.rotateX}deg) rotateY(${portraitTilt.rotateY}deg)`,
                transition: "transform 220ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              className="relative w-full group/avatar"
            >
              <button
                type="button"
                onClick={() => setIsPhotoModalOpen(true)}
                className="relative w-full block text-left rounded-2xl p-[1.5px] bg-gradient-to-r from-teal-700/85 via-cyan-600/75 to-emerald-600/85 shadow-lg cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary overflow-hidden group/avatar"
                aria-label={
                  t("hero.photoModal.openAria") ||
                  "Ampliar foto de perfil y ver datos curiosos de Carlos Lara Albir"
                }
                title={
                  t("hero.photoModal.openTooltip") ||
                  "Clic para ampliar foto y ver datos curiosos"
                }
              >
                <div className="relative rounded-[calc(1rem-1.5px)] bg-slate-950 p-3 flex items-center gap-4">
                  {/* Subtle Specular Glare */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-300 mix-blend-overlay"
                    style={{
                      background: `radial-gradient(circle at ${portraitTilt.glareX}% ${portraitTilt.glareY}%, rgba(255,255,255,0.28), transparent 60%)`,
                    }}
                  />

                  {/* Left Portrait Frame */}
                  <div className="w-24 h-28 sm:w-28 sm:h-32 shrink-0 rounded-xl overflow-hidden border border-teal-400/30 bg-slate-900">
                    <img
                      src="/assets/carlos-lara-480.webp"
                      srcSet="/assets/carlos-lara-480.webp 480w, /assets/carlos-lara.webp 764w"
                      sizes="112px"
                      width={320}
                      height={400}
                      fetchPriority="high"
                      decoding="async"
                      alt="Carlos Lara Albir"
                      className="w-full h-full object-cover object-top group-hover/avatar:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        const img = e.currentTarget as HTMLImageElement;
                        img.srcset = "";
                        img.src = "/assets/carlos-lara.jpg";
                      }}
                    />
                  </div>

                  {/* Right Identity HUD Block (100% unobstructed) */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-950/90 border border-teal-400/40 text-teal-300 text-xs font-mono font-bold tracking-wider uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                        ID // ARCHITECT
                      </span>
                      <span className="p-1.5 rounded-full bg-slate-900/90 border border-white/15 text-white/90 group-hover/avatar:bg-primary group-hover/avatar:text-slate-950 transition-colors shrink-0">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="text-base sm:text-lg font-extrabold text-white tracking-tight group-hover/avatar:text-teal-300 transition-colors mt-1.5">
                      Carlos Lara Albir
                    </div>
                    <div className="text-xs font-mono text-cyan-300">
                      20+ YOE · Valencia, ES
                    </div>
                    <span className="inline-flex items-center px-2 py-0.5 mt-2 rounded-md bg-teal-400/15 border border-teal-400/40 text-xs font-mono text-teal-300 font-bold">
                      + INFO · Backend &amp; AI
                    </span>
                  </div>
                </div>
              </button>
            </div>

            {/* Instant Interactive Diagnostic Console (zero overlap, immediate output) */}
            <div
              data-testid="hero-terminal-card"
              className="dark w-full bg-card/95 text-foreground border border-border/80 rounded-2xl p-4 backdrop-blur-xl shadow-xl"
            >
              {/* Window header */}
              <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-border/40 font-mono text-xs text-slate-400">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                </div>
                <div className="flex items-center gap-1.5 text-primary truncate">
                  <Terminal className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    {isArcadeMode ? "zx-spectrum-48k.rom" : currentTab.title}
                  </span>
                </div>
                <button
                  type="button"
                  data-testid="terminal-arcade-toggle"
                  onClick={() => setIsArcadeMode((prev) => !prev)}
                  className={`min-h-9 px-2.5 rounded-md border text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                    isArcadeMode
                      ? "bg-amber-400 text-black border-amber-300 shadow-[0_0_12px_rgba(245,217,10,0.45)]"
                      : "bg-slate-900/90 hover:bg-primary/20 text-amber-300 border-amber-400/40 hover:border-amber-400"
                  }`}
                  title="Easter Egg: Space Invaders / Arkanoid / Enduro (ZX Spectrum 48K)"
                >
                  <Gamepad2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{isArcadeMode ? "EXIT ROM" : "ZX 48K"}</span>
                </button>
              </div>

              {/* Diagnostic Trace Tabs */}
              <div
                role="tablist"
                aria-label="Diagnostic Telemetry Traces"
                className="flex items-center gap-1.5 mb-2.5 overflow-x-auto"
              >
                {TRACE_TABS.map((tab) => {
                  const isSelected = !isArcadeMode && activeTrace === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      data-testid={`trace-tab-${tab.id}`}
                      onClick={() => {
                        setActiveTrace(tab.id);
                        setIsArcadeMode(false);
                      }}
                      className={`min-h-9 px-2.5 rounded-md font-mono text-xs transition-colors cursor-pointer whitespace-nowrap border ${
                        isSelected
                          ? "bg-primary/20 border-primary/50 text-primary font-semibold"
                          : "bg-slate-900/60 border-border/40 text-slate-300 hover:text-white hover:border-border"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Code Terminal Output OR ZX Spectrum 48K ASCII Arcade */}
              {isArcadeMode ? (
                <React.Suspense
                  fallback={
                    <div className="h-[305px] rounded-xl bg-background/85 border border-border/40 flex items-center justify-center font-mono text-xs text-primary">
                      Loading ZX Spectrum 48K ROM...
                    </div>
                  }
                >
                  <ZxSpectrumArcade
                    initialMode={arcadeInitialGame}
                    onExit={() => setIsArcadeMode(false)}
                  />
                </React.Suspense>
              ) : (
                <div
                  data-testid="terminal-scroll-body"
                  className="terminal-scroll-container font-mono text-xs bg-background/85 rounded-xl p-3 sm:p-3.5 border border-border/40 h-[215px] sm:h-[225px] max-h-[215px] sm:max-h-[225px] overflow-y-auto overflow-x-auto flex flex-col text-left leading-relaxed"
                >
                  {currentTab.lines.map((line, idx) => (
                    <div
                      key={`${currentTab.id}-${idx}`}
                      className={`min-h-[1.25rem] whitespace-pre ${
                        line.startsWith("import")
                          ? "text-cyan-400 font-semibold"
                          : line.startsWith("const") || line.startsWith("await")
                          ? "text-primary font-semibold"
                          : line.includes("//")
                          ? "text-slate-400 italic"
                          : line.includes("console.log")
                          ? "text-emerald-400"
                          : line.includes("'")
                          ? "text-amber-300"
                          : "text-foreground"
                      }`}
                    >
                      {line === "" ? "\u00A0" : line}
                    </div>
                  ))}
                </div>
              )}

              {/* Terminal Footer Status Bar */}
              <div className="mt-3 pt-2.5 border-t border-border/40 flex items-center justify-between gap-2 text-xs font-mono">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                  <span>
                    {isArcadeMode
                      ? "Sinclair ZX Spectrum 48K · ASCII CRT"
                      : "MCP & Claude Code Ready"}
                  </span>
                </div>
                <span className="text-slate-400 font-medium">SDD &amp; Harness Verified</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Photo Enlarge & Fun Facts Modal (WCAG AccessibleModal) */}
      <AccessibleModal
        isOpen={isPhotoModalOpen}
        onClose={() => setIsPhotoModalOpen(false)}
        titleId="photo-modal-title"
        maxWidthClass="max-w-xl"
        panelClassName="p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
      >
        <div className="relative text-left">
          {/* Close Button */}
          <button
            id="photo-modal-close-btn"
            type="button"
            onClick={() => setIsPhotoModalOpen(false)}
            className="absolute top-0 right-0 min-w-10 min-h-10 inline-flex items-center justify-center rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors cursor-pointer"
            aria-label={t("hero.photoModal.close") || "Cerrar modal"}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Tag / Badge */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono text-primary mb-4">
            <Award className="w-3.5 h-3.5 shrink-0" />
            <span>{t("hero.photoModal.badge") || "DETRÁS DEL CÓDIGO"}</span>
          </div>

          {/* Profile Card Header with High-Res Image */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 mb-6">
            <div className="relative shrink-0">
              <img
                src="/assets/carlos-lara.webp"
                alt="Carlos Lara Albir"
                className="w-32 h-44 sm:w-40 sm:h-52 rounded-2xl object-cover object-top border-2 border-primary/50 shadow-xl"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "/assets/carlos-lara.jpg";
                }}
              />
              <div className="absolute -bottom-2 -right-2 px-2.5 py-1 rounded-full bg-slate-900 dark:bg-black border border-emerald-500/70 shadow-lg flex items-center gap-1.5 text-xs font-mono text-white font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span>20+ YOE</span>
              </div>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h3 id="photo-modal-title" className="text-xl sm:text-2xl font-bold text-foreground">
                {t("hero.photoModal.title") || "Carlos Lara Albir"}
              </h3>
              <div className="text-xs sm:text-sm font-semibold text-primary mt-1">
                {t("hero.photoModal.role") || "Agentic Engineer & Senior Backend Architect"}
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs font-mono text-muted-foreground mt-2">
                <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{t("hero.photoModal.location") || "Valencia, España · 20+ Años en Producción"}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                {t("hero.photoModal.tagline") ||
                  "Sistemas distribuidos de alta concurrencia + SDD, Harness Engineering e IA agéntica."}
              </p>
            </div>
          </div>

          {/* Interactive Fun Facts Section */}
          <div className="border-t border-border/40 pt-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="text-xs font-mono font-bold text-primary flex items-center gap-1.5">
                <span>💡</span>
                <span>{t("hero.photoModal.curiositiesTitle") || "¿SABÍAS QUÉ...? · DATOS CURIOSOS"}</span>
              </div>
              <span className="text-xs font-mono text-muted-foreground">
                {currentFactIndex + 1} / {factKeys.length}
              </span>
            </div>

            {/* Fact Selector Pills */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {factKeys.map((key, idx) => {
                const isActive = idx === currentFactIndex;
                const tag = t(`hero.photoModal.facts.${key}.tag`);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setCurrentFactIndex(idx)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                      isActive
                        ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                        : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>

            {/* Active Fact Card */}
            {(() => {
              const activeKey = factKeys[currentFactIndex];
              const title = t(`hero.photoModal.facts.${activeKey}.title`);
              const desc = t(`hero.photoModal.facts.${activeKey}.desc`);
              return (
                <div className="p-3.5 sm:p-4 rounded-xl bg-muted/30 border border-border/60">
                  <div className="text-xs sm:text-sm font-bold text-foreground mb-1">{title}</div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              );
            })()}

            {/* Footer Buttons */}
            <div className="mt-4 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setCurrentFactIndex((prev) => (prev + 1) % factKeys.length)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>{t("hero.photoModal.nextButton") || "Ver otra curiosidad"}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsPhotoModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-muted hover:bg-muted/80 text-foreground transition-all cursor-pointer"
              >
                {t("hero.photoModal.close") || "Cerrar"}
              </button>
            </div>
          </div>
        </div>
      </AccessibleModal>
    </section>
  );
};
