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
import { ContactSection } from "../src/components/ContactSection";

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
    expect(articles.length).toBe(7);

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

  it("vite.config.ts enables source maps, async CSS transformation, and optimal manualChunks splitting", () => {
    const viteConfig = readFile("vite.config.ts");
    expect(viteConfig).toContain("sourcemap: true");
    expect(viteConfig).toContain("asyncCssPlugin");
    expect(viteConfig).toContain("manualChunks");
    expect(viteConfig).toContain("'icons'");
  });

  it("ProjectsSection and EducationSection keep badges single-line with flex-wrap so labels never split awkwardly", async () => {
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
    expect(articles.length).toBe(7);

    for (const article of articles) {
      const spans = Array.from(article.querySelectorAll("span"));
      const featuredBadge = spans.find((s) => s.textContent?.includes("Destacado"));
      if (featuredBadge) {
        expect(featuredBadge.className).toContain("whitespace-nowrap");
        expect(featuredBadge.className).toContain("shrink-0");
        expect(featuredBadge.parentElement?.className).toContain("flex-wrap");
      }
      const categoryBadge = spans.find((s) => s.className.includes("bg-primary/10"));
      expect(categoryBadge).toBeDefined();
      expect(categoryBadge?.className).toContain("whitespace-nowrap");
    }

    const eduSrc = readFile("src/components/EducationSection.tsx");
    expect(eduSrc).toContain("whitespace-nowrap");
  });

  it("index.html renders #prepaint-shell as a sibling BEFORE empty #root without duplicate <h1> or breaking <noscript>", () => {
    const html = readFile("index.html");
    expect(html).toContain('<style id="critical-shell-css">');
    expect(html).toContain('<div id="prepaint-shell" class="prepaint-shell">');
    expect(html).toContain('id="ps-skip"');
    expect(html).toContain('id="ps-pill"');
    expect(html).toContain('id="ps-summary"');
    expect(html).toContain('id="ps-foot"');
    expect(html).toContain('<div id="root"></div>');

    const shellPos = html.indexOf('<div id="prepaint-shell"');
    const rootPos = html.indexOf('<div id="root"></div>');
    expect(shellPos).toBeGreaterThan(-1);
    expect(rootPos).toBeGreaterThan(shellPos);

    const shellSlice = html.slice(shellPos, rootPos);
    expect(shellSlice).not.toContain("<h1");
    expect(shellSlice).toContain("Carlos Lara Albir");

    const summaryMatch = html.match(/<p id="ps-summary"[^>]*>([\s\S]*?)<\/p>/);
    expect(summaryMatch).not.toBeNull();
    expect(summaryMatch![1].trim().length).toBeGreaterThanOrEqual(350);
    expect(html).toContain("font-size:1.125rem;line-height:1.7");
    expect(html).toContain("white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis;min-height:2rem");
    expect(html).toContain("font-family:system-ui,-apple-system,BlinkMacSystemFont");
    expect(html).toContain("!important");

    const noscriptMatch = html.match(/<noscript>([\s\S]*?)<\/noscript>/);
    expect(noscriptMatch).not.toBeNull();
    expect(noscriptMatch![1]).toContain("<main");
  });

  it("main.tsx waits for pending print-media async CSS before mounting React to prevent top:7045 layout jump", () => {
    const mainSrc = readFile("src/main.tsx");
    expect(mainSrc).toContain("waitForAppStyles");
    expect(mainSrc).toContain('media="print"');
  });

  it("WelcomeScreen adopts existing sibling #prepaint-shell when present and renders standalone JSX when absent", async () => {
    const welcomeSrc = readFile("src/components/WelcomeScreen.tsx");
    expect(welcomeSrc).not.toContain("framer-motion");

    // 1. Standalone JSX mode (no #prepaint-shell)
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <ThemeProvider>
          <LanguageProvider>
            <WelcomeScreen onWelcomeComplete={() => {}} />
          </LanguageProvider>
        </ThemeProvider>
      );
    });

    const innerCard = container.querySelector(".opacity-100");
    expect(innerCard).not.toBeNull();
    expect(container.textContent).toContain("https://carloslara.dev");

    await act(async () => {
      root.unmount();
    });

    // 2. Sibling #prepaint-shell adoption mode
    const shell = document.createElement("div");
    shell.id = "prepaint-shell";
    const skipBtn = document.createElement("button");
    skipBtn.id = "ps-skip";
    shell.appendChild(skipBtn);
    const pill = document.createElement("div");
    pill.id = "ps-pill";
    shell.appendChild(pill);
    document.body.prepend(shell);

    let completed = false;
    const root2 = createRoot(container);
    await act(async () => {
      root2.render(
        <ThemeProvider>
          <LanguageProvider>
            <WelcomeScreen onWelcomeComplete={() => { completed = true; }} />
          </LanguageProvider>
        </ThemeProvider>
      );
    });

    // Does not render a duplicate overlay inside React container
    expect(container.children.length).toBe(0);

    await act(async () => {
      skipBtn.click();
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 450));
    });
    expect(completed).toBe(true);
    expect(shell.style.display).toBe("none");
  });

  it("HeroSection left bio column uses initial={false} and compact subtitle size strictly smaller than #ps-summary", () => {
    const heroSrc = readFile("src/components/HeroSection.tsx");
    expect(heroSrc).not.toContain("initial={{ opacity: 0, y: 25 }}");
    expect(heroSrc).toContain("initial={false}");
    expect(heroSrc).toContain("text-sm sm:text-base text-muted-foreground mt-6 leading-relaxed max-w-2xl");
  });

  it("ContactSection displays concise non-truncated location across ES/EN/VA", async () => {
    for (const [file, expected] of [
      ["src/i18n/es.json", "Valencia, España"],
      ["src/i18n/en.json", "Valencia, Spain"],
      ["src/i18n/va.json", "València, Espanya"],
    ] as const) {
      const json = JSON.parse(readFile(file));
      expect(json.contact.locationValue).toBe(expected);
    }

    const root = createRoot(container);
    await act(async () => {
      root.render(
        <ThemeProvider>
          <LanguageProvider>
            <ContactSection />
          </LanguageProvider>
        </ThemeProvider>
      );
    });

    const locationEl = Array.from(container.querySelectorAll("div")).find(
      (el) => el.textContent?.trim() === "Valencia, España"
    );
    expect(locationEl).toBeDefined();
    expect(locationEl?.className).not.toContain("truncate");
  });

  it("HeroSection and OffTopicSection code-split heavy easter egg components via React.lazy", () => {
    const heroSrc = readFile("src/components/HeroSection.tsx");
    expect(heroSrc).toMatch(/React\.lazy\(\(\)\s*=>\s*import\(["']\.\/ZxSpectrumArcade["']\)/);

    const offTopicSrc = readFile("src/components/offtopic/OffTopicSection.tsx");
    expect(offTopicSrc).toMatch(/React\.lazy\(\(\)\s*=>\s*import\(["']\.\/ArcheryGame["']\)/);
    expect(offTopicSrc).toMatch(/React\.lazy\(\(\)\s*=>\s*import\(["']\.\/HifiPlayer["']\)/);
    expect(offTopicSrc).toMatch(/React\.lazy\(\(\)\s*=>\s*import\(["']\.\/MotoThrottle["']\)/);
  });
});
