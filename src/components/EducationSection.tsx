import React from "react";
import {
  Brain,
  Award,
  Layers,
  Code2,
  Plane,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface EducationItem {
  id: string;
  icon: React.ReactNode;
  titleKey: string;
  institutionKey: string;
  descKey: string;
  tagKey: string;
  chipsKey: string;
}

export const EducationSection: React.FC = () => {
  const { t, tArray } = useLanguage();

  const primaryAcademicItems: EducationItem[] = [
    {
      id: "ai",
      icon: <Brain className="w-5 h-5 text-primary" />,
      titleKey: "education.aiDegree.title",
      institutionKey: "education.aiDegree.institution",
      descKey: "education.aiDegree.desc",
      tagKey: "education.aiDegree.tag",
      chipsKey: "education.aiDegree.chips",
    },
    {
      id: "cs",
      icon: <Code2 className="w-5 h-5 text-cyan-700 dark:text-cyan-400" />,
      titleKey: "education.csDegree.title",
      institutionKey: "education.csDegree.institution",
      descKey: "education.csDegree.desc",
      tagKey: "education.csDegree.tag",
      chipsKey: "education.csDegree.chips",
    },
    {
      id: "dai",
      icon: <Layers className="w-5 h-5 text-indigo-700 dark:text-indigo-300" />,
      titleKey: "education.daiDegree.title",
      institutionKey: "education.daiDegree.institution",
      descKey: "education.daiDegree.desc",
      tagKey: "education.daiDegree.tag",
      chipsKey: "education.daiDegree.chips",
    },
  ];

  const secondaryCredentialItems: EducationItem[] = [
    {
      id: "leadership",
      icon: <Award className="w-5 h-5 text-amber-700 dark:text-amber-400" />,
      titleKey: "education.archery.title",
      institutionKey: "education.archery.institution",
      descKey: "education.archery.desc",
      tagKey: "education.archery.tag",
      chipsKey: "education.archery.chips",
    },
    {
      id: "drones",
      icon: <Plane className="w-5 h-5 text-sky-700 dark:text-sky-400" />,
      titleKey: "education.drones.title",
      institutionKey: "education.drones.institution",
      descKey: "education.drones.desc",
      tagKey: "education.drones.tag",
      chipsKey: "education.drones.chips",
    },
  ];

  const renderCard = (item: EducationItem) => {
    const chips = tArray(item.chipsKey);
    return (
      <div
        key={item.id}
        className="p-4 sm:p-6 md:p-7 rounded-2xl bg-card/70 border border-border/80 backdrop-blur-md shadow-lg hover:border-primary/40 transition-all card-hover flex flex-col justify-between text-left group"
      >
        <div>
          {/* Header Tag & Institution Badge */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-1.5">
              {item.icon}
              <span>{t(item.tagKey)}</span>
            </span>

            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-primary/10 border border-primary/20 text-primary font-semibold whitespace-nowrap max-w-full truncate">
              {t(item.institutionKey)}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
            {t(item.titleKey)}
          </h3>

          {/* Description */}
          <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-prose">
            {t(item.descKey)}
          </p>

          {/* Special badges for Archery leadership */}
          {item.id === "leadership" && (
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                <span>{t("education.archery.champBadge")}</span>
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-primary/10 border border-primary/30 text-primary flex items-center gap-1.5">
                <span>{t("education.archery.focusBadge")}</span>
              </span>
            </div>
          )}
        </div>

        {/* Competency Chips */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border/40">
          {chips.map((chip) => (
            <span
              key={chip}
              className="px-2.5 py-1 rounded-md text-xs font-mono bg-background/80 border border-border/60 text-muted-foreground"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section id="education" className="py-16 px-4 sm:px-6 lg:px-8 relative z-10 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-4 tracking-tight">
            <span>{t("education.title") || "Background & Disciplina"}</span>
            <span className="block mt-1 bg-gradient-to-r from-teal-700 via-cyan-600 to-emerald-600 dark:from-teal-300 dark:via-cyan-300 dark:to-emerald-300 bg-clip-text text-transparent">
              {t("education.titleHighlight") || "Curiosidad Continua & Rendimiento"}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground max-w-prose mx-auto leading-relaxed">
            {t("education.subtitle") ||
              "Curiosidad técnica constante, bases formales de ingeniería y disciplina deportiva de alto rendimiento."}
          </p>
        </div>

        {/* Primary Academic Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {primaryAcademicItems.map(renderCard)}
        </div>

        {/* Secondary Discipline & Certification Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          {secondaryCredentialItems.map(renderCard)}
        </div>
      </div>
    </section>
  );
};

