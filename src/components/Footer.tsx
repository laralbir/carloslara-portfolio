import React from "react";
import { Mail, FileText, Bot, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { useLanguage } from "@/context/LanguageContext";

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickNavLinks = [
    { href: "#experience", label: t("nav.experience") || "Trayectoria" },
    { href: "#projects", label: t("nav.projects") || "Proyectos" },
    { href: "#sdd", label: t("nav.aiSdd") || "IA & SDD" },
    { href: "#about", label: t("nav.strengths") || "Fortalezas" },
    { href: "#skills", label: t("nav.skills") || "Stack" },
    { href: "#education", label: t("nav.education") || "Formación" },
    { href: "#offtopic", label: t("nav.offtopic") || "Aficiones" },
    { href: "#contact", label: t("nav.contact") || "Contacto" },
  ];

  return (
    <footer className="mt-24 border-t border-border/60 bg-card/40 backdrop-blur-md relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 text-left">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-700 to-cyan-700 dark:from-primary dark:to-cyan-400 flex items-center justify-center text-primary-foreground shadow-md font-mono text-sm font-bold">
                CL
              </div>
              <span className="text-lg font-bold tracking-tight">Carlos Lara Albir</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-prose leading-relaxed">
              {t("footer.desc") ||
                "Agentic Engineer & Senior Backend Architect. Sistemas distribuidos resilientes, sincronización en tiempo real y flujos agénticos guiados por SDD y Harness Engineering."}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com/laralbir"
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg bg-card border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/carlos-lara-albir-687277a4"
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg bg-card border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:info@carloslara.dev"
                className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg bg-card border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
                aria-label="Email Carlos Lara"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold mb-4">
              {t("footer.navTitle") || "Navegación"}
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-muted-foreground">
              {quickNavLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center py-1 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* AI & Machine-Readable Resumes */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold mb-4 flex items-center gap-1.5">
              <Bot className="w-3.5 h-3.5 text-primary" />
              <span>{t("footer.aiTitle") || "Machine-Readable (AI)"}</span>
            </h2>
            <ul className="space-y-1 text-muted-foreground font-mono text-xs">
              <li>
                <a
                  href="/cv/"
                  className="inline-flex items-center gap-1.5 py-1.5 hover:text-primary transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                  <span>/cv/ (HTML / Print PDF)</span>
                </a>
              </li>
              <li>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1.5 hover:text-primary transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400 shrink-0" />
                  <span>/llms.txt (AI Brief)</span>
                </a>
              </li>
              <li>
                <a
                  href="/llms-full.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1.5 hover:text-primary transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>/llms-full.txt (Full Corpus)</span>
                </a>
              </li>
              <li>
                <a
                  href="/cv.md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1.5 hover:text-primary transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
                  <span>/cv.md (Markdown CV)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>&copy; {currentYear} Carlos Lara Albir. {t("footer.rights") || "Todos los derechos reservados."}</span>
            <span className="hidden sm:inline text-border">·</span>
            <span className="inline-flex items-center gap-1.5 text-primary font-mono font-medium">
              <Bot className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400 shrink-0" />
              <span>{t("footer.builtWith") || "Diseñado y desarrollado al 100% con IA agéntica y Spec-Driven Development."}</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              <span>{t("footer.edgePowered") || "GitHub Pages"}</span>
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 min-h-11 px-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
              aria-label={t("footer.backToTop") || "Volver arriba"}
            >
              <span>{t("footer.backToTop") || "Subir"}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
