import React, { useEffect, useState, useRef, useCallback } from "react";
import { Terminal, FastForward, Cpu } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface WelcomeScreenProps {
  onWelcomeComplete: () => void;
}

function markWelcomeSeen(): void {
  try {
    sessionStorage.setItem("welcome_seen", "1");
  } catch {
    // Ignore storage restrictions
  }
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onWelcomeComplete }) => {
  const [phase, setPhase] = useState(0);
  const [exitAnimation, setExitAnimation] = useState(false);
  const [typedText, setTypedText] = useState("");
  const { t } = useLanguage();
  const [adoptsExternalShell] = useState<boolean>(() => {
    if (typeof document === "undefined") return false;
    const shell = document.getElementById("prepaint-shell");
    return Boolean(shell && shell.style.display !== "none");
  });
  const doneTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isDismissingRef = useRef(false);

  const domainUrl = "https://carloslara.dev";

  const msg1 = t("welcome.msg1") || "Ingeniería Agéntica & Arquitectura Backend";
  const msg2 = t("welcome.msg2") || "Más de 20 Años en Sistemas Distribuidos de Alta Concurrencia";
  const msg3 = t("welcome.msg3") || "SDD & Harness Engineering · 0 Reverts";
  const welcomeMessages = [msg1, msg2, msg3];

  const triggerDismiss = useCallback(
    (delayMs: number) => {
      if (isDismissingRef.current) return;
      isDismissingRef.current = true;
      markWelcomeSeen();

      const shell =
        typeof document !== "undefined" ? document.getElementById("prepaint-shell") : null;

      if (adoptsExternalShell && shell) {
        shell.style.opacity = "0";
        shell.style.transform = "translateY(-16px) scale(0.98)";
        shell.style.pointerEvents = "none";
      } else {
        setExitAnimation(true);
      }

      if (doneTimerRef.current) clearTimeout(doneTimerRef.current);
      doneTimerRef.current = setTimeout(() => {
        if (shell) shell.style.display = "none";
        onWelcomeComplete();
      }, delayMs);
    },
    [adoptsExternalShell, onWelcomeComplete]
  );

  // Keep #ps-pill rotating across messages while leaving #ps-summary untouched (preserves 0.8s LCP)
  useEffect(() => {
    if (!adoptsExternalShell || typeof document === "undefined") return;
    const pill = document.getElementById("ps-pill");
    if (pill) {
      pill.textContent = welcomeMessages[phase % welcomeMessages.length];
    }
  }, [adoptsExternalShell, phase, msg1, msg2, msg3]);

  useEffect(() => {
    const p1 = setTimeout(() => setPhase(1), 350);
    const p2 = setTimeout(() => setPhase(2), 850);
    const p3 = setTimeout(() => setPhase(3), 1350);
    const finish = setTimeout(() => {
      triggerDismiss(400);
    }, 1800);

    const externalSkipBtn =
      adoptsExternalShell && typeof document !== "undefined"
        ? document.getElementById("ps-skip")
        : null;
    const onExternalSkip = () => {
      clearTimeout(finish);
      triggerDismiss(150);
    };
    externalSkipBtn?.addEventListener("click", onExternalSkip);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        clearTimeout(finish);
        triggerDismiss(100);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(p1);
      clearTimeout(p2);
      clearTimeout(p3);
      clearTimeout(finish);
      if (doneTimerRef.current) clearTimeout(doneTimerRef.current);
      externalSkipBtn?.removeEventListener("click", onExternalSkip);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [adoptsExternalShell, triggerDismiss]);

  useEffect(() => {
    if (adoptsExternalShell || phase < 2) return;
    let i = 0;
    const timer = setInterval(() => {
      if (i <= domainUrl.length) {
        setTypedText(domainUrl.substring(0, i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [adoptsExternalShell, phase]);

  const handleSkip = () => {
    triggerDismiss(150);
  };

  if (adoptsExternalShell) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[110] overflow-hidden bg-background flex items-center justify-center p-4">
      {/* Skip button in top right */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-6 right-6 z-20 flex items-center gap-1.5 min-h-11 px-4 py-2 rounded-full text-xs font-mono border border-border/60 bg-card/80 backdrop-blur-md text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all cursor-pointer"
        aria-label={t("welcome.skip") || "Saltar"}
      >
        <span>{t("welcome.skip") || "Saltar"}</span>
        <FastForward className="w-3.5 h-3.5" />
      </button>

      {/* Ambient background halos */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full blur-[100px] bg-primary/20" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full blur-[100px] bg-cyan-500/20" />
      </div>

      {/* Rendered immediately opaque for standalone fallback */}
      <div
        className={`w-full max-w-2xl mx-auto text-center px-4 transition-all duration-300 ${
          exitAnimation
            ? "opacity-0 -translate-y-6 scale-[0.97]"
            : "opacity-100 translate-y-0 scale-100"
        }`}
      >
        {/* Phase 0: Badge pill */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs sm:text-sm font-mono mb-6">
          <Cpu className="h-4 w-4 animate-spin text-primary shrink-0" style={{ animationDuration: "6s" }} />
          <span>{welcomeMessages[phase % welcomeMessages.length]}</span>
        </div>

        {/* Name and greeting */}
        <div className="space-y-3">
          <p className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            <span className="text-foreground">Carlos Lara Albir</span>
          </p>
          <div className="text-lg sm:text-2xl font-mono text-primary font-medium tracking-wide">
            Agentic Engineer &amp; Senior Backend Architect
          </div>
        </div>

        {/* Terminal URL */}
        <div className="mt-6">
          <div className="inline-flex items-center justify-center min-w-[240px] gap-2 px-5 py-2.5 rounded-xl border border-border/80 bg-card/80 backdrop-blur-md font-mono text-sm sm:text-base text-cyan-700 dark:text-cyan-400 shadow-xl">
            <Terminal className="h-4 w-4 text-primary shrink-0" />
            <span>{typedText || domainUrl}</span>
            <span className="w-2 h-4 bg-primary inline-block shrink-0" />
          </div>
        </div>

        {/* Progress indicator */}
        <div className="mt-8">
          <div className="h-1 w-24 mx-auto rounded-full bg-primary/80" />
          <p className="mt-3 text-xs font-mono text-muted-foreground">
            {t("welcome.telemetry") || "Initializing high-availability telemetry..."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
