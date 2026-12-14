import React, { useState, useEffect } from "react";
import {
  Sun,
  Moon,
  Contrast,
  Menu,
  X,
  Code,
  Briefcase,
  User,
  Layers,
  Mail,
  Gamepad2,
  Cpu,
  GraduationCap,
} from "lucide-react";
import { useLanguage, Language } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";

const OBSERVED_SECTION_IDS = [
  "hero",
  "experience",
  "projects",
  "sdd",
  "about",
  "skills",
  "education",
  "offtopic",
  "contact",
] as const;

export const Navbar: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { resolvedTheme, toggleTheme, a11yContrast, toggleA11yContrast } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 20);

      const offset = 160;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;
      if (docHeight > winHeight && window.scrollY + winHeight >= docHeight - 24) {
        if (document.getElementById("contact")) {
          setActiveSection("contact");
          return;
        }
      }

      let current: string = "hero";
      let hasAnySection = false;

      for (const id of OBSERVED_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        hasAnySection = true;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }

      if (!hasAnySection) return;

      if (current === "hero") {
        const heroEl = document.getElementById("hero");
        const expEl = document.getElementById("experience");
        if (heroEl && heroEl.getBoundingClientRect().bottom <= offset && expEl) {
          current = "experience";
        }
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    if (window.scrollY > 0) {
      updateScrollState();
    }

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const tr = (key: string, fallback: string) => {
    const val = t(key);
    return val === key ? fallback : val;
  };

  const navLinks = [
    { id: "experience", href: "#experience", label: tr("nav.experience", "Trayectoria") },
    { id: "projects", href: "#projects", label: tr("nav.projects", "Proyectos") },
    { id: "sdd", href: "#sdd", label: tr("nav.aiSdd", "IA & SDD") },
    { id: "about", href: "#about", label: tr("nav.strengths", "Fortalezas") },
    { id: "contact", href: "#contact", label: tr("nav.contact", "Contacto") },
  ];

  const mobileNavLinks = [
    { id: "experience", href: "#experience", label: tr("nav.experience", "Trayectoria"), icon: Layers },
    { id: "projects", href: "#projects", label: tr("nav.projects", "Proyectos"), icon: Briefcase },
    { id: "sdd", href: "#sdd", label: tr("nav.aiSdd", "IA & SDD"), icon: Cpu },
    { id: "about", href: "#about", label: tr("nav.strengths", "Fortalezas"), icon: User },
    { id: "skills", href: "#skills", label: tr("nav.skills", "Stack"), icon: Code },
    { id: "education", href: "#education", label: tr("nav.education", "Formación"), icon: GraduationCap },
    { id: "offtopic", href: "#offtopic", label: tr("nav.offtopic", "Aficiones"), icon: Gamepad2 },
    { id: "contact", href: "#contact", label: tr("nav.contact", "Contacto"), icon: Mail },
  ];

  const roleTag = tr("nav.roleTag", "Backend & AI Architect");
  const contrastLabel = a11yContrast
    ? tr("a11y.contrastActive", "Modo alto contraste activado")
    : tr("a11y.toggleContrast", "Alternar modo alto contraste");
  const contrastShortLabel = a11yContrast
    ? tr("a11y.contrastShortOn", "Contrast ON")
    : tr("a11y.contrastShort", "Contrast");
  const themeLabel = tr("nav.themeToggle", "Alternar tema");

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-background/90 backdrop-blur-md border-b border-border/60 shadow-lg py-2"
            : "bg-background/60 backdrop-blur-sm border-b border-border/30 py-3"
        }`}
        aria-label={tr("nav.ariaMain", "Navegación principal")}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={() => setActiveSection("hero")}
            className="flex items-center gap-2.5 text-foreground font-bold tracking-tight hover:text-primary transition-colors group shrink-0"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-700 to-cyan-700 dark:from-primary dark:to-cyan-400 flex items-center justify-center text-primary-foreground shadow-md group-hover:scale-105 transition-transform font-mono text-sm font-bold">
              CL
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-semibold tracking-wide leading-tight">
                Carlos Lara Albir
              </span>
              <span className="text-xs font-mono text-muted-foreground group-hover:text-primary transition-colors leading-tight">
                {roleTag}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (5 clean text-only links) */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveSection(link.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-primary bg-primary/10 font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-card/60"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right Controls: Desktop/Tablet Controls + Mobile Quick Toggles + Tablet/Mobile Hamburger */}
          <div className="flex items-center gap-2">
            {/* Desktop & Tablet Controls: Language, High Contrast, Theme */}
            <div className="hidden sm:flex items-center gap-2">
              {/* Language Segmented Control */}
              <div
                className="flex items-center bg-card/70 border border-border/60 rounded-full p-0.5 text-xs font-mono shadow-inner"
                role="radiogroup"
                aria-label={tr("nav.ariaLang", "Seleccionar idioma")}
              >
                {(["es", "en", "va"] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    role="radio"
                    aria-checked={language === lang}
                    className={`px-2.5 py-1 rounded-full text-xs font-mono uppercase transition-all cursor-pointer ${
                      language === lang
                        ? "bg-gradient-to-r from-teal-700 to-cyan-700 dark:from-primary dark:to-cyan-400 text-primary-foreground font-semibold shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              {/* High Contrast Toggle */}
              <button
                type="button"
                onClick={toggleA11yContrast}
                aria-pressed={a11yContrast}
                title={contrastLabel}
                aria-label={contrastLabel}
                className={`w-9 h-9 inline-flex items-center justify-center rounded-full border transition-all cursor-pointer ${
                  a11yContrast
                    ? "border-amber-500 bg-amber-500/15 text-amber-700 dark:border-amber-400 dark:bg-amber-400/20 dark:text-amber-300 shadow-md ring-2 ring-amber-400/50"
                    : "border-border/60 hover:bg-card/70 text-muted-foreground hover:text-foreground"
                }`}
              >
                <Contrast className="w-4 h-4" />
                <span className="sr-only">{contrastLabel}</span>
              </button>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                title={themeLabel}
                aria-label={themeLabel}
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-border/60 hover:bg-card/70 text-muted-foreground hover:text-foreground transition-all cursor-pointer"
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                )}
                <span className="sr-only">{themeLabel}</span>
              </button>
            </div>

            {/* Mobile Quick Toggles (< sm) */}
            <div className="flex sm:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={toggleA11yContrast}
                aria-pressed={a11yContrast}
                className={`min-w-11 min-h-11 flex items-center justify-center rounded-lg border transition-all cursor-pointer ${
                  a11yContrast
                    ? "border-amber-500 bg-amber-500/15 text-amber-700 dark:border-amber-400 dark:bg-amber-400/20 dark:text-amber-300 ring-1 ring-amber-400/60"
                    : "border-border/60 text-muted-foreground hover:text-foreground"
                }`}
                title={contrastLabel}
                aria-label={contrastLabel}
              >
                <Contrast className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="min-w-11 min-h-11 flex items-center justify-center rounded-lg border border-border/60 text-muted-foreground hover:text-foreground cursor-pointer"
                title={themeLabel}
                aria-label={themeLabel}
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                )}
              </button>
            </div>

            {/* Tablet & Mobile Hamburger Menu Button (< lg) */}
            <div className="flex lg:hidden items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="min-w-11 min-h-11 flex items-center justify-center rounded-lg border border-border/60 text-foreground hover:bg-card/70 transition-colors cursor-pointer"
                aria-label={
                  mobileMenuOpen
                    ? tr("nav.closeMenu", "Cerrar menú")
                    : tr("nav.openMenu", "Abrir menú")
                }
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Tablet & Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden px-4 pt-3 pb-6 bg-background/95 backdrop-blur-xl border-b border-border/60 shadow-xl space-y-4">
            <div className="grid grid-cols-2 gap-2 pt-2">
              {mobileNavLinks.map((link) => {
                const Icon = link.icon;
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => {
                      setActiveSection(link.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2 min-h-11 px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
                      isActive
                        ? "text-primary bg-primary/10 border-primary/40 font-semibold"
                        : "bg-card/50 border-border/40 text-foreground hover:border-primary/50"
                    }`}
                  >
                    <Icon className="w-4 h-4 text-primary shrink-0" />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Mobile Language and Contrast controls */}
            <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/40">
              <div
                className="flex items-center gap-1 bg-card/70 border border-border/60 rounded-full p-1"
                role="radiogroup"
                aria-label={tr("nav.ariaLang", "Seleccionar idioma")}
              >
                {(["es", "en", "va"] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    role="radio"
                    aria-checked={language === lang}
                    onClick={() => {
                      setLanguage(lang);
                      setMobileMenuOpen(false);
                    }}
                    className={`min-h-9 px-2.5 py-1 text-xs font-mono uppercase rounded-full transition-colors cursor-pointer ${
                      language === lang
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleA11yContrast}
                aria-pressed={a11yContrast}
                className={`min-w-11 min-h-11 flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                  a11yContrast
                    ? "border-amber-500 bg-amber-500/15 text-amber-700 dark:border-amber-400 dark:bg-amber-400/20 dark:text-amber-300"
                    : "border-border/60 text-muted-foreground hover:text-foreground"
                }`}
              >
                <Contrast className="w-4 h-4 shrink-0" />
                <span>{contrastShortLabel}</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
