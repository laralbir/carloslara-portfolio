import React, { useState } from "react";
import {
  Mail,
  MapPin,
  Copy,
  Check,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { useToast } from "@/hooks/use-toast";

const CONTACT_FALLBACKS: Record<string, Record<Language, string>> = {
  "contact.linkedinDesc": {
    es: "Perfil profesional & red",
    en: "Professional profile & network",
    va: "Perfil professional i xarxa",
  },
  "contact.githubDesc": {
    es: "Repositorios, specs & commits",
    en: "Repositories, specs & commits",
    va: "Repositoris, specs i commits",
  },
  "contact.locationDesc": {
    es: "Remoto / Híbrido · Europa",
    en: "Remote / Hybrid · Europe",
    va: "Remot / Híbrid · Europa",
  },
  "contact.emailCopyErrorToast": {
    es: "No se pudo copiar automáticamente",
    en: "Could not copy automatically",
    va: "No s'ha pogut copiar automàticament",
  },
  "contact.emailCopyErrorToastDesc": {
    es: "Copia manualmente: info@carloslara.dev",
    en: "Copy manually: info@carloslara.dev",
    va: "Copia manualment: info@carloslara.dev",
  },
};

export const ContactSection: React.FC = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const emailAddress = "info@carloslara.dev";

  const tr = (key: string) => {
    const val = t(key);
    if (val !== key) return val;
    return CONTACT_FALLBACKS[key]?.[language] ?? key;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      toast({
        title: t("contact.emailCopiedToast") || "¡Email copiado al portapapeles! 📋",
        description: t("contact.emailCopiedToastDesc") || "info@carloslara.dev listo para pegar.",
        variant: "success",
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast({
        title: tr("contact.emailCopyErrorToast"),
        description: tr("contact.emailCopyErrorToastDesc"),
        variant: "destructive",
      });
    }
  };

  return (
    <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            {t("contact.title") || `${t("contact.titlePrefix") || "¿Nos"} ${t("contact.titleHighlight") || "conocemos?"}`}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {t("contact.subtitle") ||
              "Abierto a roles de Senior Backend Engineer, Staff Engineer, Tech Lead o consultoría especializada en sistemas de alta disponibilidad e ingeniería agéntica."}
          </p>
        </div>

        {/* Direct Info Cards (1 row on desktop, max 2 rows on tablet) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto text-left">
          {/* Email Card with 1-Click Copy */}
          <div className="p-4 sm:p-5 rounded-2xl bg-card/80 border border-border/80 backdrop-blur-md shadow-lg hover:border-primary/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-2.5 text-xs font-mono uppercase text-muted-foreground font-semibold">
                <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{t("contact.emailCard") || "Email"}</span>
              </div>
              <a
                href={`mailto:${emailAddress}`}
                className="text-sm sm:text-base font-bold text-foreground hover:text-primary transition-colors block truncate"
              >
                {emailAddress}
              </a>
            </div>
            <div className="mt-3 pt-2.5 border-t border-border/40 flex items-center justify-between gap-2 min-h-[28px]">
              <span className="text-xs text-muted-foreground truncate">
                {t("contact.emailResponse") || "Bandeja personal directa"}
              </span>
              <button
                id="copy-email-btn"
                type="button"
                onClick={handleCopyEmail}
                className="px-2.5 py-1 rounded-md border border-border/60 hover:border-primary/40 text-muted-foreground hover:text-foreground text-xs font-mono inline-flex items-center gap-1 shrink-0 transition-all cursor-pointer"
                title={t("contact.emailCopy") || "Copiar"}
                aria-label={t("contact.emailCopy") || "Copiar email"}
              >
                {copied ? (
                  <Check className="w-3 h-3 text-emerald-700 dark:text-emerald-400" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
                <span>{copied ? (t("contact.emailCopied") || "Copiado") : (t("contact.emailCopy") || "Copiar")}</span>
              </button>
            </div>
          </div>

          {/* LinkedIn Card */}
          <div className="relative p-4 sm:p-5 rounded-2xl bg-card/80 border border-border/80 backdrop-blur-md shadow-lg hover:border-primary/40 transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center gap-1.5 mb-2.5 text-xs font-mono uppercase text-muted-foreground font-semibold">
                <LinkedinIcon className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400 shrink-0" />
                <span>{t("contact.linkedinCard") || "LinkedIn"}</span>
              </div>
              <a
                href="https://www.linkedin.com/in/carlos-lara-albir-687277a4"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm sm:text-base font-bold text-foreground hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors flex items-center justify-between gap-1 after:content-[''] after:absolute after:inset-0"
              >
                <span className="truncate">carlos-lara-albir</span>
                <span className="text-xs font-mono text-primary group-hover:translate-x-1 transition-transform shrink-0">
                  ➔
                </span>
              </a>
            </div>
            <p className="text-xs text-muted-foreground mt-3 pt-2.5 border-t border-border/40 min-h-[28px] flex items-center">
              <span className="truncate">{tr("contact.linkedinDesc")}</span>
            </p>
          </div>

          {/* GitHub Card */}
          <div className="relative p-4 sm:p-5 rounded-2xl bg-card/80 border border-border/80 backdrop-blur-md shadow-lg hover:border-primary/40 transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center gap-1.5 mb-2.5 text-xs font-mono uppercase text-muted-foreground font-semibold">
                <GithubIcon className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
                <span>{t("contact.githubCard") || "GitHub"}</span>
              </div>
              <a
                href="https://github.com/laralbir"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm sm:text-base font-bold text-foreground hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors flex items-center justify-between gap-1 after:content-[''] after:absolute after:inset-0"
              >
                <span className="truncate">laralbir</span>
                <span className="text-xs font-mono text-primary group-hover:translate-x-1 transition-transform shrink-0">
                  ➔
                </span>
              </a>
            </div>
            <p className="text-xs text-muted-foreground mt-3 pt-2.5 border-t border-border/40 min-h-[28px] flex items-center">
              <span className="truncate">{tr("contact.githubDesc")}</span>
            </p>
          </div>

          {/* Location Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-card/80 border border-border/80 backdrop-blur-md shadow-lg hover:border-primary/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 mb-2.5 text-xs font-mono uppercase text-muted-foreground font-semibold">
                <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{t("contact.locationCard") || "Ubicación"}</span>
              </div>
              <div className="text-sm sm:text-base font-bold text-foreground">
                {t("contact.locationValue") || "Valencia, España"}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-3 pt-2.5 border-t border-border/40 min-h-[28px] flex items-center">
              <span className="truncate">{tr("contact.locationDesc")}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
