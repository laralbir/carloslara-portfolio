import { describe, it, expect, beforeAll, beforeEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "../src/context/LanguageContext";
import { ThemeProvider } from "../src/context/ThemeContext";
import { Footer } from "../src/components/Footer";
import { ProjectsSection } from "../src/components/ProjectsSection";
import { HeroSection } from "../src/components/HeroSection";
import { OffTopicSection } from "../src/components/offtopic/OffTopicSection";
import { WelcomeScreen } from "../src/components/WelcomeScreen";

const rootDir = path.resolve(__dirname, "..");

function readFile(relPath: string): string {
  return fs.readFileSync(path.join(rootDir, relPath), "utf-8");
}

describe("PageSpeed Insights A11y, Agentic Navigation & Performance Guards", () => {
  let container: HTMLDivElement;

  beforeAll(() => {
    process.on("unhandledRejection", (reason: any) => {
      if (
        reason &&
        (reason.name === "AbortError" ||
          reason.message?.includes("The animation was canceled"))
      ) {
        return;
      }
    });
  });

  beforeEach(() => {
    document.body.innerHTML = "";
    container = document.createElement("div");
    document.body.appendChild(container);
    localStorage.setItem("user_lang", "es");
    localStorage.setItem("user_theme", "light");
  });

  it("Footer uses sequential <h2> column headings (no <h4> jumps) and WCAG AA light-mode contrast", async () => {
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <ThemeProvider>
          <LanguageProvider>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      );
    });

    const footer = container.querySelector("footer");
    expect(footer).not.toBeNull();
    expect(footer?.querySelectorAll("h4").length).toBe(0);

    const h2Texts = Array.from(footer?.querySelectorAll("h2") || []).map((el) =>
      el.textContent?.trim()
    );
    expect(h2Texts).toContain("Navegación");
    expect(h2Texts).toContain("Machine-Readable (AI)");

    const hostingBadge = Array.from(footer?.querySelectorAll("span") || []).find((el) =>
      el.className.includes("text-emerald-700")
    );
    expect(hostingBadge).toBeDefined();
  });

  it("CSS custom properties enforce WCAG AA contrast in light mode and crisp dark foreground in dark mode", () => {
    const indexCss = readFile("src/index.css");
    expect(indexCss).toContain("--primary: 174 100% 22%;");
    expect(indexCss).toContain("--primary-foreground: 0 0% 100%;");
    expect(indexCss).toContain("--primary-foreground: 222 47% 8%;");

    const themesCss = readFile("src/styles/themes.css");
    expect(themesCss).toContain("--accent-primary: #007065;");
    expect(themesCss).toContain("--accent-primary: #00bba7;");
  });

  it("ProjectsSection avoids <article role='button'>, separates GitHub <a> from <button>, and uses WCAG amber-700 in light mode", async () => {
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <MotionConfig reducedMotion="user">
          <ThemeProvider>
            <LanguageProvider>
              <ProjectsSection />
            </LanguageProvider>
          </ThemeProvider>
        </MotionConfig>
      );
    });

    const articles = Array.from(container.querySelectorAll("article"));
    expect(articles.length).toBe(6);

    for (const article of articles) {
      expect(article.getAttribute("role")).toBeNull();
      expect(article.getAttribute("tabindex")).toBeNull();

      const btn = article.querySelector("button[type='button']");
      expect(btn).not.toBeNull();

      const links = Array.from(article.querySelectorAll("a"));
      for (const link of links) {
        expect(link.closest("button")).toBeNull();
      }
    }

    const projectsSrc = readFile("src/components/ProjectsSection.tsx");
    expect(projectsSrc).toContain("text-amber-700");
    expect(projectsSrc).not.toContain("text-amber-500 ");
  });

  it("index.html loads Google Fonts non-blocking without breaking the semantic <noscript> <main> fallback", () => {
    const html = readFile("index.html");
    expect(html).toContain('rel="preload" as="style" href="https://fonts.googleapis.com/css2?');
    expect(html).toContain('media="print" onload="this.media=\'all\'"');

    const noscriptMatch = html.match(/<noscript>([\s\S]*?)<\/noscript>/);
    expect(noscriptMatch).not.toBeNull();
    expect(noscriptMatch![1]).toContain("Carlos Lara Albir");
    expect(noscriptMatch![1]).toContain("<main");
  });

  it("provides < 45 KiB carlos-lara-480.webp and HeroSection portrait uses responsive srcSet with high fetchPriority", async () => {
    const avatar480Path = path.join(rootDir, "public/assets/carlos-lara-480.webp");
    expect(fs.existsSync(avatar480Path)).toBe(true);
    const stat = fs.statSync(avatar480Path);
    expect(stat.size).toBeLessThan(45 * 1024);

    const root = createRoot(container);
    await act(async () => {
      root.render(
        <MotionConfig reducedMotion="user">
          <ThemeProvider>
            <LanguageProvider>
              <HeroSection />
            </LanguageProvider>
          </ThemeProvider>
        </MotionConfig>
      );
    });

    const avatarImg = container.querySelector("img[alt='Carlos Lara Albir']") as HTMLImageElement | null;
    expect(avatarImg).not.toBeNull();
    expect(avatarImg?.getAttribute("src")).toBe("/assets/carlos-lara-480.webp");
    expect(avatarImg?.getAttribute("srcset") || avatarImg?.getAttribute("srcSet")).toContain(
      "/assets/carlos-lara-480.webp 480w"
    );
    expect(avatarImg?.getAttribute("width")).toBe("320");
    expect(avatarImg?.getAttribute("height")).toBe("400");
    expect(avatarImg?.getAttribute("fetchpriority") || avatarImg?.getAttribute("fetchPriority")).toBe(
      "high"
    );
  });

  it("OffTopicSection photos use lazy loading and async decoding", async () => {
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <MotionConfig reducedMotion="user">
          <ThemeProvider>
            <LanguageProvider>
              <OffTopicSection />
            </LanguageProvider>
          </ThemeProvider>
        </MotionConfig>
      );
    });

    const images = Array.from(container.querySelectorAll("img"));
    expect(images.length).toBe(3);
    for (const img of images) {
      expect(img.getAttribute("loading")).toBe("lazy");
      expect(img.getAttribute("decoding")).toBe("async");
      expect(img.getAttribute("width")).toBe("800");
      expect(img.getAttribute("height")).toBe("600");
    }
  });

  it("WelcomeScreen avoids duplicate <h1>, uses contrast-safe URL text, and mounts all phase containers from frame 0 to prevent CLS", async () => {
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <MotionConfig reducedMotion="user">
          <ThemeProvider>
            <LanguageProvider>
              <WelcomeScreen onWelcomeComplete={() => {}} />
            </LanguageProvider>
          </ThemeProvider>
        </MotionConfig>
      );
    });

    expect(container.querySelectorAll("h1").length).toBe(0);
    expect(container.textContent).toContain("Carlos Lara Albir");
    expect(container.textContent).toContain("Agentic Engineer & Senior Backend Architect");
    expect(container.textContent).toContain("Iniciando telemetría de alta disponibilidad");

    const src = readFile("src/components/WelcomeScreen.tsx");
    expect(src).toContain("text-cyan-700 dark:text-cyan-400");
  });

  it("vite.config.ts enables source maps for first-party JS bundles", () => {
    const viteConfig = readFile("vite.config.ts");
    expect(viteConfig).toContain("sourcemap: true");
  });
});
