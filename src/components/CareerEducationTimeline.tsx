import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  Brain,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  GraduationCap,
  Layers,
  Plane,
  Plus,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { AccessibleModal } from "@/components/ui/AccessibleModal";

export type TimelineCategory = "experience" | "education";
export type TimelineFilter = "all" | TimelineCategory;

interface MilestoneConfig {
  id: string;
  year: number;
  category: TimelineCategory;
  expKey?: string;
  eduKey?: string;
  technologies?: string[];
  toneIndex: number;
  icon: "briefcase" | "plane" | "brain" | "award" | "code" | "layers";
}

interface YearColumn {
  year: number;
  top?: MilestoneConfig;
  bottom?: MilestoneConfig;
}

interface ToneStyle {
  chevronBg: string;
  chevronStroke: string;
  chevronSelectedBg: string;
  chevronText: string;
  chevronSelectedText: string;
  pillBg: string;
  pillBorder: string;
  pillText: string;
}

const EXPERIENCE_TONES: ToneStyle[] = [
  {
    chevronBg: "fill-teal-600/15 dark:fill-teal-400/15",
    chevronStroke: "stroke-teal-700/70 dark:stroke-teal-400/70",
    chevronSelectedBg: "fill-teal-700 dark:fill-teal-500",
    chevronText: "text-teal-950 dark:text-teal-100",
    chevronSelectedText: "text-white dark:text-slate-950",
    pillBg: "bg-teal-600/15 dark:bg-teal-400/15",
    pillBorder: "border-teal-700/35 dark:border-teal-400/40",
    pillText: "text-teal-900 dark:text-teal-200",
  },
  {
    chevronBg: "fill-cyan-600/15 dark:fill-cyan-400/15",
    chevronStroke: "stroke-cyan-700/70 dark:stroke-cyan-400/70",
    chevronSelectedBg: "fill-cyan-700 dark:fill-cyan-400",
    chevronText: "text-cyan-950 dark:text-cyan-100",
    chevronSelectedText: "text-white dark:text-slate-950",
    pillBg: "bg-cyan-600/15 dark:bg-cyan-400/15",
    pillBorder: "border-cyan-700/35 dark:border-cyan-400/40",
    pillText: "text-cyan-900 dark:text-cyan-200",
  },
  {
    chevronBg: "fill-emerald-600/15 dark:fill-emerald-400/15",
    chevronStroke: "stroke-emerald-700/70 dark:stroke-emerald-400/70",
    chevronSelectedBg: "fill-emerald-700 dark:fill-emerald-400",
    chevronText: "text-emerald-950 dark:text-emerald-100",
    chevronSelectedText: "text-white dark:text-slate-950",
    pillBg: "bg-emerald-600/15 dark:bg-emerald-400/15",
    pillBorder: "border-emerald-700/35 dark:border-emerald-400/40",
    pillText: "text-emerald-900 dark:text-emerald-200",
  },
];

const EDUCATION_TONES: ToneStyle[] = [
  {
    chevronBg: "fill-indigo-600/15 dark:fill-indigo-400/15",
    chevronStroke: "stroke-indigo-700/70 dark:stroke-indigo-300/70",
    chevronSelectedBg: "fill-indigo-700 dark:fill-indigo-400",
    chevronText: "text-indigo-950 dark:text-indigo-100",
    chevronSelectedText: "text-white dark:text-slate-950",
    pillBg: "bg-indigo-600/15 dark:bg-indigo-400/15",
    pillBorder: "border-indigo-700/35 dark:border-indigo-300/40",
    pillText: "text-indigo-900 dark:text-indigo-200",
  },
  {
    chevronBg: "fill-sky-600/15 dark:fill-sky-400/15",
    chevronStroke: "stroke-sky-700/70 dark:stroke-sky-300/70",
    chevronSelectedBg: "fill-sky-700 dark:fill-sky-400",
    chevronText: "text-sky-950 dark:text-sky-100",
    chevronSelectedText: "text-white dark:text-slate-950",
    pillBg: "bg-sky-600/15 dark:bg-sky-400/15",
    pillBorder: "border-sky-700/35 dark:border-sky-300/40",
    pillText: "text-sky-900 dark:text-sky-200",
  },
  {
    chevronBg: "fill-amber-500/15 dark:fill-amber-400/15",
    chevronStroke: "stroke-amber-700/70 dark:stroke-amber-300/70",
    chevronSelectedBg: "fill-amber-700 dark:fill-amber-400",
    chevronText: "text-amber-950 dark:text-amber-100",
    chevronSelectedText: "text-white dark:text-slate-950",
    pillBg: "bg-amber-500/15 dark:bg-amber-400/15",
    pillBorder: "border-amber-700/35 dark:border-amber-300/40",
    pillText: "text-amber-900 dark:text-amber-200",
  },
];

// Reverse-chronological order (newest year on the left -> oldest year on the right), strictly one 4-digit year per chevron
const MILESTONES: MilestoneConfig[] = [
  {
    id: "aiDegree",
    year: 2026,
    category: "education",
    eduKey: "aiDegree",
    toneIndex: 0,
    icon: "brain",
  },
  {
    id: "drones",
    year: 2026,
    category: "education",
    eduKey: "drones",
    toneIndex: 1,
    icon: "plane",
  },
  {
    id: "avantio",
    year: 2018,
    category: "experience",
    expKey: "avantio",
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
    toneIndex: 0,
    icon: "briefcase",
  },
  {
    id: "orca",
    year: 2016,
    category: "experience",
    expKey: "orca",
    technologies: ["SQL Server", "MySQL", "PHP", "BI", "Stored Procedures", "ETL"],
    toneIndex: 1,
    icon: "briefcase",
  },
  {
    id: "blue",
    year: 2015,
    category: "experience",
    expKey: "blue",
    technologies: ["PHP", "MySQL", "JavaScript", "PLM", "Linux"],
    toneIndex: 2,
    icon: "briefcase",
  },
  {
    id: "archeryJudge",
    year: 2015,
    category: "education",
    eduKey: "archery",
    toneIndex: 2,
    icon: "award",
  },
  {
    id: "binn",
    year: 2014,
    category: "experience",
    expKey: "binn",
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
    toneIndex: 0,
    icon: "briefcase",
  },
  {
    id: "archeryCoach",
    year: 2012,
    category: "education",
    eduKey: "archery",
    toneIndex: 2,
    icon: "award",
  },
  {
    id: "fbcv",
    year: 2010,
    category: "experience",
    expKey: "fbcv",
    technologies: ["SQL", "Desktop Apps", "Sports Licensing"],
    toneIndex: 1,
    icon: "briefcase",
  },
  {
    id: "serolo",
    year: 2006,
    category: "experience",
    expKey: "serolo",
    technologies: [
      "Microsoft SQL Server",
      "Bare-Metal",
      "Real-Time Ticketing",
      "Access Turnstiles",
    ],
    toneIndex: 2,
    icon: "briefcase",
  },
  {
    id: "csDegree",
    year: 2005,
    category: "education",
    eduKey: "csDegree",
    toneIndex: 0,
    icon: "code",
  },
  {
    id: "daiDegree",
    year: 2003,
    category: "education",
    eduKey: "daiDegree",
    toneIndex: 1,
    icon: "layers",
  },
];

function renderFormattedPoint(text: string): React.ReactNode {
  if (!text || typeof text !== "string") return text;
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
  return text.replace(/<\/?[a-zA-Z0-9]+[^>]*>/g, "");
}

function renderIcon(icon: MilestoneConfig["icon"], className: string) {
  switch (icon) {
    case "plane":
      return <Plane aria-hidden="true" className={className} />;
    case "brain":
      return <Brain aria-hidden="true" className={className} />;
    case "award":
      return <Award aria-hidden="true" className={className} />;
    case "code":
      return <Code2 aria-hidden="true" className={className} />;
    case "layers":
      return <Layers aria-hidden="true" className={className} />;
    default:
      return <Briefcase aria-hidden="true" className={className} />;
  }
}

const CurvedConnector: React.FC<{ direction: "up" | "down"; selected: boolean }> = ({
  direction,
  selected,
}) => {
  const strokeClass = selected
    ? "stroke-primary"
    : "stroke-foreground/55 dark:stroke-muted-foreground/80";

  if (direction === "up") {
    return (
      <svg
        data-connector="up"
        aria-hidden="true"
        viewBox="0 0 44 48"
        className={`w-10 h-11 shrink-0 transition-colors duration-200 ${strokeClass}`}
        fill="none"
      >
        <path
          d="M20 46 C 12 36, 12 24, 24 22 C 33 21, 33 32, 24 31 C 16 30, 17 16, 22 4"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.5 10 L 22 3.5 L 27.5 10.5"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      data-connector="down"
      aria-hidden="true"
      viewBox="0 0 44 48"
      className={`w-10 h-11 shrink-0 transition-colors duration-200 ${strokeClass}`}
      fill="none"
    >
      <path
        d="M24 2 C 32 12, 32 24, 20 26 C 11 27, 11 16, 20 17 C 28 18, 27 32, 22 44"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 37.5 L 22 44.5 L 27.5 38"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const CareerEducationTimeline: React.FC = () => {
  const { t, tArray } = useLanguage();
  const [filter, setFilter] = useState<TimelineFilter>(() => {
    if (typeof window !== "undefined" && window.location.hash === "#education") {
      return "education";
    }
    return "all";
  });
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (typeof window !== "undefined" && window.location.hash === "#education") {
      return "aiDegree";
    }
    return "avantio";
  });
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const modalBodyRef = useRef<HTMLDivElement | null>(null);
  const chevronRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const visibleMilestones = useMemo(() => {
    if (filter === "all") return MILESTONES;
    return MILESTONES.filter((m) => m.category === filter);
  }, [filter]);

  const yearColumns = useMemo<YearColumn[]>(() => {
    const grouped: { year: number; items: MilestoneConfig[] }[] = [];
    for (const m of visibleMilestones) {
      const existing = grouped.find((g) => g.year === m.year);
      if (existing) {
        existing.items.push(m);
      } else {
        grouped.push({ year: m.year, items: [m] });
      }
    }

    return grouped.map((group, idx) => {
      if (group.items.length >= 2) {
        return {
          year: group.year,
          top: group.items[0],
          bottom: group.items[1],
        };
      }
      const single = group.items[0];
      return idx % 2 === 0
        ? { year: group.year, top: single }
        : { year: group.year, bottom: single };
    });
  }, [visibleMilestones]);

  // Ordered sequence matching visual column order for detail Prev/Next
  const orderedMilestones = useMemo(() => {
    const list: MilestoneConfig[] = [];
    for (const col of yearColumns) {
      if (col.top) list.push(col.top);
      if (col.bottom) list.push(col.bottom);
    }
    return list;
  }, [yearColumns]);

  // Keep selectedId synced to visible milestones when filter changes
  useEffect(() => {
    if (!orderedMilestones.some((m) => m.id === selectedId) && orderedMilestones.length > 0) {
      setSelectedId(orderedMilestones[0].id);
    }
  }, [orderedMilestones, selectedId]);

  // Sync with URL hash (#education switches to education filter; #experience stays on timeline)
  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === "#education") {
        setFilter("education");
        setSelectedId("aiDegree");
      }
    };
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  // Reset modal body scroll position when opening or switching milestones
  useEffect(() => {
    if (modalOpen && modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }
  }, [modalOpen, selectedId]);

  const selectedIndex = Math.max(
    0,
    orderedMilestones.findIndex((m) => m.id === selectedId)
  );
  const selectedMilestone = orderedMilestones[selectedIndex] || orderedMilestones[0];

  const selectAndCenter = (id: string, focusYearBtn?: number, openModal = false) => {
    setSelectedId(id);
    if (openModal) {
      setModalOpen(true);
    }
    const targetMilestone = orderedMilestones.find((m) => m.id === id);
    const btn = chevronRefs.current[focusYearBtn ?? targetMilestone?.year ?? -1];
    if (btn) {
      if (focusYearBtn !== undefined) btn.focus();
      if (typeof btn.scrollIntoView === "function") {
        btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    }
  };

  const handleChevronClick = (col: YearColumn) => {
    const colMilestones = [col.top, col.bottom].filter(Boolean) as MilestoneConfig[];
    if (colMilestones.length === 0) return;
    if (colMilestones.length === 2 && selectedId === colMilestones[0].id) {
      selectAndCenter(colMilestones[1].id, undefined, false);
      return;
    }
    selectAndCenter(colMilestones[0].id, undefined, false);
  };

  const handleChevronKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, colIdx: number) => {
    if (!yearColumns.length) return;
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") {
      nextIdx = Math.min(yearColumns.length - 1, colIdx + 1);
    } else if (e.key === "ArrowLeft") {
      nextIdx = Math.max(0, colIdx - 1);
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = yearColumns.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const targetCol = yearColumns[nextIdx];
      const targetMilestone = targetCol.top || targetCol.bottom;
      if (targetMilestone) {
        selectAndCenter(targetMilestone.id, targetCol.year);
      }
    }
  };

  const scrollTrackBy = (delta: number) => {
    const scroller = trackRef.current;
    if (!scroller || typeof scroller.scrollBy !== "function") return;
    scroller.scrollBy({ left: delta, behavior: "smooth" });
  };

  const getTone = (m: MilestoneConfig): ToneStyle => {
    if (m.category === "education") {
      return EDUCATION_TONES[m.toneIndex % EDUCATION_TONES.length];
    }
    return EXPERIENCE_TONES[m.toneIndex % EXPERIENCE_TONES.length];
  };

  const experienceCount = MILESTONES.filter((m) => m.category === "experience").length;
  const educationCount = MILESTONES.filter((m) => m.category === "education").length;

  const selectedTone = getTone(selectedMilestone);
  const selectedIsExp = selectedMilestone.category === "experience";
  const isArchery =
    selectedMilestone.id === "archeryCoach" || selectedMilestone.id === "archeryJudge";

  const detailHeading = (() => {
    if (selectedMilestone.id === "archeryCoach") return t("timeline.archeryCoachTitle");
    if (selectedMilestone.id === "archeryJudge") return t("timeline.archeryJudgeTitle");
    if (selectedIsExp) return t(`experience.${selectedMilestone.expKey}.company`);
    return t(`education.${selectedMilestone.eduKey}.title`);
  })();

  const detailSubheading = selectedIsExp
    ? t(`experience.${selectedMilestone.expKey}.role`)
    : t(`education.${selectedMilestone.eduKey}.institution`);
  const detailPeriod = t(`timeline.items.${selectedMilestone.id}.periodFull`);
  const detailPoints = selectedIsExp
    ? tArray(`experience.${selectedMilestone.expKey}.points`)
    : [];
  const detailEduDesc = !selectedIsExp
    ? t(`education.${selectedMilestone.eduKey}.desc`)
    : "";
  const detailChips = selectedIsExp
    ? selectedMilestone.technologies || []
    : tArray(`education.${selectedMilestone.eduKey}.chips`);

  const renderCallout = (
    item: MilestoneConfig,
    position: "top" | "bottom",
    isSelected: boolean
  ) => {
    const tone = getTone(item);
    const shortTitle = t(`timeline.items.${item.id}.shortTitle`);
    const shortDesc = t(`timeline.items.${item.id}.shortDesc`);
    const openAria = t("timeline.openDetailAria")
      .replace("{title}", shortTitle)
      .replace("{year}", String(item.year));

    return (
      <div
        data-position={position}
        data-milestone-id={item.id}
        className="flex flex-col items-center w-full"
      >
        {position === "bottom" && <CurvedConnector direction="down" selected={isSelected} />}
        <button
          type="button"
          onClick={() => selectAndCenter(item.id, undefined, true)}
          aria-haspopup="dialog"
          aria-label={openAria}
          title={openAria}
          className={`group timeline-focus-target w-full rounded-2xl p-2.5 text-left transition-all cursor-pointer border ${
            isSelected
              ? "bg-card/95 border-primary/60 shadow-md"
              : "bg-card/55 border-transparent hover:bg-card/85 hover:border-border/70"
          }`}
        >
          <div className="flex items-center justify-between gap-1.5 w-full">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-bold tracking-tight min-w-0 ${tone.pillBg} ${tone.pillBorder} ${tone.pillText}`}
            >
              {renderIcon(item.icon, "w-3.5 h-3.5 shrink-0")}
              <span className="truncate">{shortTitle}</span>
            </span>
            <span
              data-testid="timeline-expand-icon"
              aria-hidden="true"
              className="w-6 h-6 rounded-full border border-border/80 bg-background/90 text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-focus-visible:bg-primary group-focus-visible:text-primary-foreground flex items-center justify-center transition-colors shrink-0 shadow-xs"
            >
              <Plus aria-hidden="true" className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground leading-snug text-center">{shortDesc}</p>
        </button>
        {position === "top" && <CurvedConnector direction="up" selected={isSelected} />}
      </div>
    );
  };

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 scroll-mt-20">
      <span
        id="education"
        aria-hidden="true"
        className="block -mt-20 pt-20 pointer-events-none"
      />
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            {t("timeline.titlePrefix")}
            <span className="bg-gradient-to-r from-teal-700 via-cyan-600 to-emerald-600 dark:from-teal-300 dark:via-cyan-300 dark:to-emerald-300 bg-clip-text text-transparent">
              {t("timeline.titleHighlight")}
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {t("timeline.subtitle")}
          </p>
        </div>

        {/* Filter Bar + Legend + Horizontal Scroll Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          {/* Segmented Filters */}
          <div
            role="group"
            aria-label={t("timeline.filterAria")}
            className="inline-flex flex-wrap lg:flex-nowrap items-center gap-2 shrink-0"
          >
            <button
              type="button"
              data-testid="timeline-filter-all"
              aria-pressed={filter === "all"}
              onClick={() => setFilter("all")}
              className={`timeline-focus-target inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-semibold border transition-all cursor-pointer active:scale-97 ${
                filter === "all"
                  ? "bg-primary text-primary-foreground border-primary shadow-md"
                  : "bg-card/70 text-foreground border-border/70 hover:border-primary/50"
              }`}
            >
              <Layers aria-hidden="true" className="w-3.5 h-3.5" />
              <span>
                {t("timeline.filterAll")} ({MILESTONES.length})
              </span>
            </button>

            <button
              type="button"
              data-testid="timeline-filter-experience"
              aria-pressed={filter === "experience"}
              onClick={() => setFilter("experience")}
              className={`timeline-focus-target inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-semibold border transition-all cursor-pointer active:scale-97 ${
                filter === "experience"
                  ? "bg-teal-700 dark:bg-teal-400 text-white dark:text-slate-950 border-teal-700 dark:border-teal-400 shadow-md"
                  : "bg-card/70 text-foreground border-border/70 hover:border-teal-600/50"
              }`}
            >
              <Briefcase aria-hidden="true" className="w-3.5 h-3.5" />
              <span>
                {t("timeline.filterExperience")} ({experienceCount})
              </span>
            </button>

            <button
              type="button"
              data-testid="timeline-filter-education"
              aria-pressed={filter === "education"}
              onClick={() => setFilter("education")}
              className={`timeline-focus-target inline-flex items-center gap-2 min-h-11 px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-semibold border transition-all cursor-pointer active:scale-97 ${
                filter === "education"
                  ? "bg-indigo-700 dark:bg-indigo-400 text-white dark:text-slate-950 border-indigo-700 dark:border-indigo-400 shadow-md"
                  : "bg-card/70 text-foreground border-border/70 hover:border-indigo-600/50"
              }`}
            >
              <GraduationCap aria-hidden="true" className="w-3.5 h-3.5" />
              <span>
                {t("timeline.filterEducation")} ({educationCount})
              </span>
            </button>
          </div>

          {/* Horizontal Scroll Controls */}
          <div className="flex items-center justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollTrackBy(-440)}
                aria-label={t("timeline.scrollPrevAria")}
                className="timeline-focus-target min-w-11 min-h-11 inline-flex items-center justify-center rounded-full border border-border/70 bg-card/80 text-foreground hover:border-primary/50 hover:text-primary transition-all cursor-pointer active:scale-95"
              >
                <ChevronLeft aria-hidden="true" className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrackBy(440)}
                aria-label={t("timeline.scrollNextAria")}
                className="timeline-focus-target min-w-11 min-h-11 inline-flex items-center justify-center rounded-full border border-border/70 bg-card/80 text-foreground hover:border-primary/50 hover:text-primary transition-all cursor-pointer active:scale-95"
              >
                <ChevronRight aria-hidden="true" className="w-4 h-4" />
              </button>
          </div>
        </div>

        {/* Horizontal Infographic Chevron Canvas */}
        <div className="rounded-3xl border border-border/70 bg-card/45 backdrop-blur-md shadow-xl timeline-grid-canvas p-3 sm:p-5">
          <div
            ref={trackRef}
            role="region"
            aria-label={t("timeline.trackAria")}
            className="timeline-scroll-track relative pb-3"
          >
            <div className="flex items-stretch">
              <div
                className="grid grid-flow-col auto-cols-[212px] sm:auto-cols-[232px] py-2 px-4 sm:px-6"
                style={{ gridTemplateRows: "minmax(185px, auto) auto minmax(185px, auto)" }}
              >
                {yearColumns.map((col, colIdx) => {
                  const colMilestones = [col.top, col.bottom].filter(Boolean) as MilestoneConfig[];
                  const activeMilestone =
                    colMilestones.find((m) => m.id === selectedMilestone.id) || colMilestones[0];
                  const isYearSelected = colMilestones.some(
                    (m) => m.id === selectedMilestone.id
                  );
                  const tone = getTone(activeMilestone);
                  const isLast = colIdx === yearColumns.length - 1;
                  const chevronPath = isLast
                    ? "M 26 2 L 230 2 L 230 66 L 26 66 L 6 34 Z"
                    : "M 26 2 L 230 2 L 210 34 L 230 66 L 26 66 L 6 34 Z";
                  const chevronAria = `${col.year}: ${colMilestones
                    .map((m) => t(`timeline.items.${m.id}.shortTitle`))
                    .join(" · ")}`;

                  return (
                    <React.Fragment key={col.year}>
                      {/* Row 1: Top Callout Slot */}
                      <div
                        className="px-2.5 flex flex-col justify-end items-center text-center"
                        style={{ gridColumn: colIdx + 1, gridRow: 1 }}
                      >
                        {col.top ? (
                          renderCallout(col.top, "top", col.top.id === selectedMilestone.id)
                        ) : (
                          <div aria-hidden="true" className="h-4" />
                        )}
                      </div>

                      {/* Row 2: Interlocking Left-Pointing Year Chevron (strictly 1 year per arrow) */}
                      <div
                        className={`flex items-center ${colIdx > 0 ? "-ml-4" : ""}`}
                        style={{ gridColumn: colIdx + 1, gridRow: 2 }}
                      >
                        <button
                          ref={(el) => {
                            chevronRefs.current[col.year] = el;
                          }}
                          type="button"
                          data-testid="timeline-chevron"
                          data-year={String(col.year)}
                          data-milestone-id={activeMilestone.id}
                          aria-label={chevronAria}
                          aria-pressed={isYearSelected}
                          aria-current={isYearSelected ? "step" : undefined}
                          onClick={() => handleChevronClick(col)}
                          onKeyDown={(e) => handleChevronKeyDown(e, colIdx)}
                          className={`timeline-focus-target relative w-full h-16 shrink-0 flex items-center justify-center cursor-pointer transition-transform duration-150 scroll-snap-align-center group ${
                            isYearSelected ? "scale-[1.03] z-20" : "hover:scale-[1.02] hover:z-10"
                          }`}
                          style={{ scrollSnapAlign: "center" }}
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 236 68"
                            preserveAspectRatio="none"
                            className="absolute inset-0 w-full h-full drop-shadow-sm overflow-visible"
                          >
                            <path
                              data-direction="left"
                              d={chevronPath}
                              strokeWidth={isYearSelected ? "2.6" : "1.8"}
                              strokeLinejoin="round"
                              className={`transition-colors duration-150 ${
                                isYearSelected
                                  ? `${tone.chevronSelectedBg} ${tone.chevronStroke}`
                                  : `${tone.chevronBg} ${tone.chevronStroke} group-hover:opacity-90`
                              }`}
                            />
                          </svg>
                          <span
                            className={`relative z-10 inline-flex items-center justify-center font-mono text-base sm:text-lg font-bold tracking-tight whitespace-nowrap px-4 ${
                              !isLast ? "pr-6 pl-5" : "pl-5 pr-3"
                            } ${isYearSelected ? tone.chevronSelectedText : tone.chevronText}`}
                          >
                            {col.year}
                          </span>
                        </button>
                      </div>

                      {/* Row 3: Bottom Callout Slot */}
                      <div
                        className="px-2.5 flex flex-col justify-start items-center text-center"
                        style={{ gridColumn: colIdx + 1, gridRow: 3 }}
                      >
                        {col.bottom ? (
                          renderCallout(
                            col.bottom,
                            "bottom",
                            col.bottom.id === selectedMilestone.id
                          )
                        ) : (
                          <div aria-hidden="true" className="h-4" />
                        )}
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Accessible Milestone Detail Modal (Fixed Header + Labels, Scrollable Body, Fixed Footer) */}
        <AccessibleModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          titleId="timeline-detail-modal-title"
          testId="timeline-detail-modal"
          maxWidthClass="max-w-3xl"
          panelClassName="p-6 sm:p-8 max-h-[85vh] flex flex-col overflow-hidden"
        >
          <div className="flex flex-col flex-1 min-h-0 text-left">
            {/* Fixed Modal Header: Badge, Period, Close Button, Sibling Switcher, Heading & Labels */}
            <div className="shrink-0 space-y-4 pb-4 border-b border-border/50">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold border whitespace-nowrap ${selectedTone.pillBg} ${selectedTone.pillBorder} ${selectedTone.pillText}`}
                  >
                    {renderIcon(selectedMilestone.icon, "w-3.5 h-3.5 shrink-0")}
                    <span>
                      {selectedIsExp
                        ? t("timeline.badgeExperience")
                        : t("timeline.badgeEducation")}
                    </span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-muted-foreground">
                    <Calendar aria-hidden="true" className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>{detailPeriod}</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label={t("projects.modalCloseAria")}
                  className="timeline-focus-target min-w-11 min-h-11 inline-flex items-center justify-center rounded-full border border-border/70 bg-background/80 text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors cursor-pointer shrink-0"
                >
                  <X aria-hidden="true" className="w-4 h-4" />
                </button>
              </div>

              {/* Dual-milestone Year Quick Switcher (when active year has 2 milestones) */}
              {(() => {
                const col = yearColumns.find((c) => c.year === selectedMilestone.year);
                if (!col?.top || !col?.bottom) return null;
                const siblings = [col.top, col.bottom];
                return (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-muted-foreground">
                      {col.year}:
                    </span>
                    {siblings.map((sib) => {
                      const sibSelected = sib.id === selectedMilestone.id;
                      return (
                        <button
                          key={sib.id}
                          type="button"
                          onClick={() => selectAndCenter(sib.id)}
                          aria-pressed={sibSelected}
                          className={`timeline-focus-target inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                            sibSelected
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-background/80 text-foreground border-border/70 hover:border-primary/50"
                          }`}
                        >
                          {renderIcon(sib.icon, "w-3 h-3 shrink-0")}
                          <span>{t(`timeline.items.${sib.id}.shortTitle`)}</span>
                        </button>
                      );
                    })}
                  </div>
                );
              })()}

              {/* Heading & Role / Institution */}
              <div>
                <h3
                  id="timeline-detail-modal-title"
                  className="text-xl sm:text-2xl font-bold text-foreground"
                >
                  {detailHeading}
                </h3>
                <p className="text-sm sm:text-base font-semibold text-primary mt-1">
                  {detailSubheading}
                </p>
              </div>

              {/* Fixed Tech / Competency Labels */}
              {detailChips.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {detailChips.map((chip) => (
                    <span
                      key={chip}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-background/80 border border-border/60 text-foreground"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Scrollable Modal Content: Highlights / Academic Details Only */}
            <div
              ref={modalBodyRef}
              data-testid="timeline-modal-body"
              tabIndex={0}
              className="timeline-focus-target flex-1 min-h-0 overflow-y-auto py-4 pr-2 overscroll-contain terminal-scroll-container"
            >
              {selectedIsExp ? (
                <ul className="space-y-2.5 max-w-prose">
                  {detailPoints.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-1"
                      />
                      <span>{renderFormattedPoint(point)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-4">
                  <ul className="space-y-2.5 max-w-prose">
                    <li className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed">
                      <CheckCircle2
                        aria-hidden="true"
                        className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-1"
                      />
                      <span>{renderFormattedPoint(detailEduDesc)}</span>
                    </li>
                  </ul>
                  {isArchery && (
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300">
                        {t("education.archery.champBadge")}
                      </span>
                      <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-primary/10 border border-primary/30 text-primary">
                        {t("education.archery.focusBadge")}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Fixed Modal Footer: Prev / Next Milestone & Close Buttons */}
            <div className="shrink-0 pt-4 border-t border-border/50 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="timeline-detail-prev"
                  disabled={selectedIndex <= 0}
                  onClick={() =>
                    selectedIndex > 0 && selectAndCenter(orderedMilestones[selectedIndex - 1].id)
                  }
                  className="timeline-focus-target inline-flex items-center gap-1 min-h-11 px-3.5 py-2 rounded-full text-xs font-mono font-semibold border border-border/70 bg-background/80 text-foreground hover:border-primary/50 hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ChevronLeft aria-hidden="true" className="w-3.5 h-3.5" />
                  <span>{t("timeline.detailPrev")}</span>
                </button>

                <button
                  type="button"
                  data-testid="timeline-detail-next"
                  disabled={selectedIndex >= orderedMilestones.length - 1}
                  onClick={() =>
                    selectedIndex < orderedMilestones.length - 1 &&
                    selectAndCenter(orderedMilestones[selectedIndex + 1].id)
                  }
                  className="timeline-focus-target inline-flex items-center gap-1 min-h-11 px-3.5 py-2 rounded-full text-xs font-mono font-semibold border border-border/70 bg-background/80 text-foreground hover:border-primary/50 hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <span>{t("timeline.detailNext")}</span>
                  <ChevronRight aria-hidden="true" className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="timeline-focus-target inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-full text-xs font-mono font-semibold border border-border/70 bg-background/80 text-foreground hover:border-primary/50 hover:text-primary cursor-pointer transition-colors"
              >
                {t("projects.modalClose")}
              </button>
            </div>
          </div>
        </AccessibleModal>
      </div>
    </section>
  );
};
