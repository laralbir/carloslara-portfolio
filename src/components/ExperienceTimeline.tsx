import React, { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, ChevronDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface ExperienceItemConfig {
  id: string;
  technologies: string[];
}

function renderFormattedPoint(text: string): React.ReactNode {
  if (!text || typeof text !== "string") return text;

  // If text contains HTML tags like <strong>, <b>, or <em>, parse them safely into React elements
  const tagRegex = /(<(?:strong|b|em)>.*?<\/(?:strong|b|em)>)/gi;
  if (tagRegex.test(text)) {
    const parts = text.split(/(<(?:strong|b|em)>.*?<\/(?:strong|b|em)>)/gi);
    return parts.map((part, idx) => {
      const match = part.match(/^<(strong|b|em)>(.*?)<\/\1>$/i);
      if (match) {
        const [, tag, innerText] = match;
        if (tag.toLowerCase() === "strong" || tag.toLowerCase() === "b") {
          return (
            <strong key={idx} className="font-semibold text-foreground">
              {innerText}
            </strong>
          );
        }
        if (tag.toLowerCase() === "em") {
          return (
            <em key={idx} className="italic text-foreground">
              {innerText}
            </em>
          );
        }
      }
      return part.replace(/<\/?[a-zA-Z0-9]+[^>]*>/g, "");
    });
  }

  // Strip any accidental unclosed or unrecognized HTML tags so raw markup never leaks
  return text.replace(/<\/?[a-zA-Z0-9]+[^>]*>/g, "");
}

export const ExperienceTimeline: React.FC = () => {
  const { t, tArray, language } = useLanguage();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExperience = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tr = (key: string, esFallback: string, enFallback: string, vaFallback?: string) => {
    const val = t(key);
    if (val && val !== key) return val;
    if (language === "en") return enFallback;
    if (language === "va") return vaFallback || esFallback;
    return esFallback;
  };

  const experiences: ExperienceItemConfig[] = [
    {
      id: "avantio",
      technologies: [
        "Node.js",
        "TypeScript",
        "AWS SQS/SNS",
        "PHP",
        "MongoDB",
        "SQL Server",
        "Claude Code",
        "MCP",
        "SDD",
        "Harness Engineering",
      ],
    },
    {
      id: "orca",
      technologies: ["SQL Server", "MySQL", "PHP", "BI", "Stored Procedures", "ETL"],
    },
    {
      id: "blue",
      technologies: ["PHP", "MySQL", "JavaScript", "PLM", "Linux"],
    },
    {
      id: "binn",
      technologies: [
        "Node.js",
        "REST APIs",
        "AWS",
        "Apache Cordova",
        "PrestaShop",
        "Magento",
        "osCommerce",
        "WordPress",
        "Linux",
      ],
    },
    {
      id: "early",
      technologies: ["Relational DBs", "SQL Server", "Bare-Metal", "Algorithms"],
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            {tr("experience.titlePrefix", "20+ Años de Backend ", "20+ Years of Backend ", "20+ Anys de Backend ")}
            <span className="bg-gradient-to-r from-teal-700 via-cyan-600 to-emerald-600 dark:from-teal-300 dark:via-cyan-300 dark:to-emerald-300 bg-clip-text text-transparent">
              {tr("experience.titleHighlight", "en Producción Real", "in Real Production", "en Producció Real")}
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {tr(
              "experience.subtitle",
              "Una trayectoria forjada desde el bare-metal hasta las arquitecturas distribuidas orientadas a eventos y la inteligencia artificial agéntica.",
              "A journey forged from bare-metal engineering to event-driven distributed architectures and agentic AI.",
              "Una trajectòria forjada des del bare-metal fins a les arquitectures distribuïdes orientades a esdeveniments i la intel·ligència artificial agèntica."
            )}
          </p>
        </div>

        {/* Centered Editorial Timeline */}
        <div className="max-w-5xl mx-auto relative space-y-5">
          {/* Vertical Spine on md+ centered in the 48px middle track (160px + 16px gap + 24px center = 200px) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[200px] top-8 bottom-8 w-px bg-border/80 pointer-events-none"
          />

          {experiences.map((exp, idx) => {
            const company = t(`experience.${exp.id}.company`);
            const role = t(`experience.${exp.id}.role`);
            const period = t(`experience.${exp.id}.period`);
            const points = tArray(`experience.${exp.id}.points`);
            const isExpanded = Boolean(expandedIds[exp.id]);
            const toggleLabel = isExpanded
              ? tr("experience.showLess", "Ver menos", "Show less", "Veure menys")
              : tr("experience.showMore", "Ver más", "Show more", "Veure més");

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative md:grid md:grid-cols-[160px_48px_1fr] md:gap-4 items-start text-left"
              >
                {/* Left Rail (desktop: aligned period with clean 24px gap; mobile: header above card) */}
                <div className="flex items-center gap-2 mb-2.5 md:mb-0 md:pt-6 md:justify-end md:text-right">
                  <Calendar className="w-3.5 h-3.5 text-primary shrink-0 md:hidden" />
                  <span className="text-xs font-mono font-semibold text-foreground md:text-muted-foreground">
                    {period}
                  </span>
                </div>

                {/* Middle Rail: Centered Desktop Timeline Marker */}
                <div
                  aria-hidden="true"
                  className="hidden md:flex justify-center pt-5 relative z-10"
                >
                  <div className="w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center text-primary shadow-sm">
                    <Briefcase className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Collapsible Card Container */}
                <div className="p-5 sm:p-6 rounded-2xl bg-card/70 border border-border/70 backdrop-blur-md hover:border-primary/40 transition-all shadow-lg">
                  <button
                    type="button"
                    onClick={() => toggleExperience(exp.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`exp-panel-${exp.id}`}
                    className="w-full text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-xl"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {company}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-semibold border border-border/70 bg-background/80 text-muted-foreground group-hover:text-primary group-hover:border-primary/40 transition-colors shrink-0">
                        <span>{toggleLabel}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-primary" : ""
                          }`}
                        />
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-semibold text-primary mt-1">
                      {role}
                    </h3>

                    {/* Always-visible Tech Chips */}
                    <div className="flex flex-wrap gap-1.5 mt-3.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-xs font-mono bg-background/80 border border-border/50 text-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </button>

                  {/* Smooth Collapsible Highlights Panel (mounted in DOM for SEO & <strong> tests) */}
                  <div
                    id={`exp-panel-${exp.id}`}
                    aria-hidden={!isExpanded}
                    className={`grid transition-[grid-template-rows,opacity,margin] duration-200 ease-out ${
                      isExpanded ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0 mt-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="space-y-2.5 pt-4 border-t border-border/50 max-w-prose">
                        {points.map((h, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-1" />
                            <span>{renderFormattedPoint(h)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
