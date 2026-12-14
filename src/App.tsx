import React, { useState, useEffect } from "react";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import { Toaster } from "./components/ui/toaster";
import { StarBackground } from "./components/StarBackground";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { SddSection } from "./components/SddSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { EducationSection } from "./components/EducationSection";
import { OffTopicSection } from "./components/offtopic/OffTopicSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { printConsoleEasterEgg } from "./scripts/visual/nerd-tech";

const BOT_UA_REGEX =
  /googlebot|bingbot|yandex|baiduspider|duckduckbot|slurp|facebot|linkedinbot|twitterbot|applebot|lighthouse|chrome-lighthouse|headlesschrome|gptbot|claudebot|perplexitybot/i;

function shouldSkipIntro(): boolean {
  if (typeof window === "undefined") return true;
  try {
    if (sessionStorage.getItem("welcome_seen") === "1") return true;
  } catch {
    // Ignore storage restrictions
  }
  if (window.location.hash || window.location.search.includes("skipIntro")) return true;
  if (typeof navigator !== "undefined") {
    if (BOT_UA_REGEX.test(navigator.userAgent || "") || Boolean((navigator as any).webdriver)) {
      return true;
    }
  }
  if (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return true;
  }
  return false;
}

export const AppContent: React.FC = () => {
  const { t } = useLanguage();

  useEffect(() => {
    printConsoleEasterEgg();
  }, []);

  const [welcomeComplete, setWelcomeComplete] = useState<boolean>(() => shouldSkipIntro());

  const skipLabel = (() => {
    const val = t("a11y.skipToContent");
    return val === "a11y.skipToContent" ? "Saltar al contenido principal" : val;
  })();

  return (
    <div className="min-h-screen bg-background text-foreground relative selection:bg-primary/30 selection:text-primary overflow-x-clip w-full max-w-full">
      {/* Skip to main content link must be the very first focusable element */}
      <a href="#main-content" className="skip-link">
        {skipLabel}
      </a>

      {/* Architectural Blueprint Background */}
      <StarBackground />

      {/* Global Toast System */}
      <Toaster />

      {/* Dismissible intro splash rendered as overlay so <main> is immediately mounted for crawlers & LCP */}
      {!welcomeComplete && (
        <WelcomeScreen onWelcomeComplete={() => setWelcomeComplete(true)} />
      )}

      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Main Sections ordered for rapid CTO/recruiter evaluation */}
      <main id="main-content">
        <HeroSection />
        <ExperienceTimeline />
        <ProjectsSection />
        <SddSection />
        <AboutSection />
        <SkillsSection />
        <EducationSection />
        <OffTopicSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
