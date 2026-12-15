import { describe, it, expect, beforeAll, beforeEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import React, { act, useState } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "../src/context/LanguageContext";
import { ThemeProvider } from "../src/context/ThemeContext";
import { Navbar } from "../src/components/Navbar";
import { HeroSection } from "../src/components/HeroSection";
import { WelcomeScreen } from "../src/components/WelcomeScreen";
import { SddSection } from "../src/components/SddSection";
import { ContactSection } from "../src/components/ContactSection";
import { ProjectsSection } from "../src/components/ProjectsSection";
import { AboutSection } from "../src/components/AboutSection";
import { EducationSection } from "../src/components/EducationSection";
import { ExperienceTimeline } from "../src/components/ExperienceTimeline";
import { OffTopicSection } from "../src/components/offtopic/OffTopicSection";
import App from "../src/App";

const rootDir = path.resolve(__dirname, "..");

function readFile(relPath: string): string {
  return fs.readFileSync(path.join(rootDir, relPath), "utf-8");
}

describe("Design Audit Fixes (Wave 1 TDD Suite)", () => {
  let container: HTMLDivElement;

  beforeAll(() => {
    process.on("unhandledRejection", (reason: any) => {
      if (
        reason &&
        (reason.name === "AbortError" ||
          reason.message?.includes("The animation was canceled") ||
          reason.message?.includes("Clipboard denied"))
      ) {
        return;
      }
    });
  });

  beforeEach(() => {
    document.body.innerHTML = "";
    container = document.createElement("div");
    document.body.appendChild(container);
    localStorage.clear();
    sessionStorage.clear();
    localStorage.setItem("user_lang", "es");
    localStorage.setItem("user_theme", "light");
    window.location.hash = "";
  });

  it("F1: Navbar supports tablet hamburger (lg:hidden, not sm:hidden), >=44px touch targets, Contrast icon, and aria-current='location'", async () => {
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <ThemeProvider>
          <LanguageProvider>
            <Navbar />
          </LanguageProvider>
        </ThemeProvider>
      );
    });

    const header = container.querySelector("header");
    expect(header).not.toBeNull();

    // Desktop links container uses hidden lg:flex
    const desktopLinks = header?.querySelector(".hidden.lg\\:flex");
    expect(desktopLinks).not.toBeNull();

    // Hamburger button has menu open/close aria-label, is inside lg:hidden and NOT inside sm:hidden
    const hamburgerBtn = Array.from(header?.querySelectorAll("button") || []).find((btn) =>
      /Abrir menú|Cerrar menú|Open menu|Close menu/i.test(btn.getAttribute("aria-label") || "")
    ) as HTMLButtonElement | undefined;
    expect(hamburgerBtn).toBeDefined();
    expect(hamburgerBtn?.closest(".sm\\:hidden")).toBeNull();
    expect(hamburgerBtn?.closest(".lg\\:hidden")).not.toBeNull();

    // Duplicate mobile quick toggles stay sm:hidden
    const mobileQuickToggles = Array.from(header?.querySelectorAll(".sm\\:hidden button") || []) as HTMLButtonElement[];
    expect(mobileQuickToggles.length).toBeGreaterThanOrEqual(2);

    // Mobile touch buttons (hamburger & sm:hidden quick toggles) have min-w-11 and min-h-11 (44px touch targets),
    // while allowing compact sm+ desktop icon buttons
    const mobileTouchButtons = [hamburgerBtn!, ...mobileQuickToggles];
    for (const btn of mobileTouchButtons) {
      expect(btn.className).toContain("min-w-11");
      expect(btn.className).toContain("min-h-11");
    }

    // Contrast toggle uses <Contrast (no <Eye import or usage in Navbar.tsx)
    const navbarSrc = readFile("src/components/Navbar.tsx");
    expect(navbarSrc).toContain("<Contrast");
    expect(navbarSrc).not.toMatch(/\bEye\b/);
    expect(navbarSrc).not.toContain("<Eye");

    // Links support aria-current="location"
    const projectsLink = desktopLinks?.querySelector("a[href='#projects']") as HTMLAnchorElement | null;
    expect(projectsLink).not.toBeNull();
    await act(async () => {
      projectsLink?.click();
    });
    expect(projectsLink?.getAttribute("aria-current")).toBe("location");
  });

  it("F2 & F13: src/index.css maps muted and font tokens in @theme/:root/.dark and index.html bare body does not force system-ui", () => {
    const indexCss = readFile("src/index.css");

    // @theme block maps --color-muted, --color-muted-foreground, --font-sans, --font-mono
    const themeMatch = indexCss.match(/@theme\s*\{([\s\S]*?)\n\}/);
    expect(themeMatch).not.toBeNull();
    const themeBlock = themeMatch![1];
    expect(themeBlock).toContain("--color-muted");
    expect(themeBlock).toContain("--color-muted-foreground");
    expect(themeBlock).toContain("--font-sans");
    expect(themeBlock).toContain("--font-mono");

    // :root and .dark define --muted and --muted-foreground
    const rootMatch = indexCss.match(/:root\s*\{([\s\S]*?)\n\s*\}/);
    const darkMatch = indexCss.match(/\.dark\s*\{([\s\S]*?)\n\s*\}/);
    expect(rootMatch).not.toBeNull();
    expect(darkMatch).not.toBeNull();
    expect(rootMatch![1]).toContain("--muted:");
    expect(rootMatch![1]).toContain("--muted-foreground:");
    expect(darkMatch![1]).toContain("--muted:");
    expect(darkMatch![1]).toContain("--muted-foreground:");

    // index.html bare body{...} rule does NOT set font-family:system-ui, while .prepaint-shell keeps !important system fonts
    const html = readFile("index.html");
    const bodyRuleMatch = html.match(/(?:^|\s)body\{([^}]*)\}/);
    expect(bodyRuleMatch).not.toBeNull();
    expect(bodyRuleMatch![1]).not.toContain("font-family:system-ui");

    const prepaintRuleMatch = html.match(/\.prepaint-shell\{([^}]*)\}/);
    expect(prepaintRuleMatch).not.toBeNull();
    expect(prepaintRuleMatch![1]).toContain("font-family:system-ui");
    expect(prepaintRuleMatch![1]).toContain("!important");
  });

  it("F3 & F12: HeroSection removes terminal overlap/min-h-[92vh] and renders immediate interactive trace tabs (mcp, eda, sdd) with flex-col", async () => {
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <MotionConfig reducedMotion="always">
          <ThemeProvider>
            <LanguageProvider>
              <HeroSection />
            </LanguageProvider>
          </ThemeProvider>
        </MotionConfig>
      );
    });

    const heroSection = container.querySelector("section#hero") as HTMLElement | null;
    expect(heroSection).not.toBeNull();
    expect(heroSection?.className).not.toContain("min-h-[92vh]");
    expect(heroSection?.innerHTML).toContain("max-w-7xl");

    const terminalCard = container.querySelector("[data-testid='hero-terminal-card']") as HTMLElement | null;
    expect(terminalCard).not.toBeNull();
    expect(terminalCard?.className).not.toContain("-mt-28");
    expect(terminalCard?.className).not.toContain("mr-20");

    const scrollBody = container.querySelector("[data-testid='terminal-scroll-body']") as HTMLElement | null;
    expect(scrollBody).not.toBeNull();
    const classes = Array.from(scrollBody?.classList || []);
    expect(classes).toContain("flex-col");
    expect(classes).not.toContain("flex-col-reverse");

    // Arcade toggle rendered alongside immediate interactive diagnostic trace tabs (mcp, eda, sdd)
    const arcadeToggle = terminalCard?.querySelector("[data-testid='terminal-arcade-toggle']");
    expect(arcadeToggle).not.toBeNull();

    const terminalButtons = Array.from(terminalCard?.querySelectorAll("button, [role='tab']") || []);
    const mcpTab = terminalButtons.find((el) => /mcp/i.test(el.textContent || el.getAttribute("data-testid") || ""));
    const edaTab = terminalButtons.find((el) => /eda/i.test(el.textContent || el.getAttribute("data-testid") || ""));
    const sddTab = terminalButtons.find((el) => /sdd/i.test(el.textContent || el.getAttribute("data-testid") || ""));

    expect(mcpTab).toBeDefined();
    expect(edaTab).toBeDefined();
    expect(sddTab).toBeDefined();

    const initialText = scrollBody?.textContent || "";
    expect(initialText.trim().length).toBeGreaterThan(20);

    await act(async () => {
      (edaTab as HTMLElement).click();
    });
    const edaText = scrollBody?.textContent || "";
    expect(edaText).not.toBe(initialText);

    await act(async () => {
      (sddTab as HTMLElement).click();
    });
    const sddText = scrollBody?.textContent || "";
    expect(sddText).not.toBe(edaText);
  });

  it("F5: WelcomeScreen dismisses on Escape within 200ms, sets sessionStorage welcome_seen='1', and App skips WelcomeScreen when set", async () => {
    let completed = false;
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <ThemeProvider>
          <LanguageProvider>
            <WelcomeScreen onWelcomeComplete={() => { completed = true; }} />
          </LanguageProvider>
        </ThemeProvider>
      );
    });

    await act(async () => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 200));
    });

    expect(completed).toBe(true);
    expect(sessionStorage.getItem("welcome_seen")).toBe("1");

    await act(async () => {
      root.unmount();
    });

    // App does not render WelcomeScreen skip button when sessionStorage welcome_seen='1'
    document.body.innerHTML = "";
    container = document.createElement("div");
    document.body.appendChild(container);
    sessionStorage.setItem("welcome_seen", "1");

    const appRoot = createRoot(container);
    await act(async () => {
      appRoot.render(
        <MotionConfig reducedMotion="always">
          <App />
        </MotionConfig>
      );
    });

    const skipBtn = container.querySelector(
      "button[aria-label='Saltar'], button[aria-label='Skip']"
    );
    expect(skipBtn).toBeNull();
  });

  it("F7: AccessibleModal renders dialog semantics, closes on Escape, and restores focus to trigger button", async () => {
    const modalModules = import.meta.glob("../src/components/ui/AccessibleModal.tsx");
    const loader = Object.values(modalModules)[0];
    expect(loader, "src/components/ui/AccessibleModal.tsx should exist").toBeDefined();
    const { AccessibleModal } = (await loader()) as { AccessibleModal: React.ComponentType<any> };

    const ModalHarness = () => {
      const [isOpen, setIsOpen] = useState(false);
      return (
        <div>
          <button type="button" id="modal-trigger-btn" onClick={() => setIsOpen(true)}>
            Open Dialog
          </button>
          <AccessibleModal
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            titleId="accessible-modal-test-title"
          >
            <h2 id="accessible-modal-test-title">Dialog Heading</h2>
            <button type="button" onClick={() => setIsOpen(false)}>
              Inside Close
            </button>
          </AccessibleModal>
        </div>
      );
    };

    const root = createRoot(container);
    await act(async () => {
      root.render(<ModalHarness />);
    });

    const triggerBtn = container.querySelector("#modal-trigger-btn") as HTMLButtonElement | null;
    expect(triggerBtn).not.toBeNull();

    await act(async () => {
      triggerBtn?.focus();
      triggerBtn?.click();
    });

    const dialog = document.body.querySelector("[role='dialog']") as HTMLElement | null;
    expect(dialog).not.toBeNull();
    expect(dialog?.getAttribute("aria-modal")).toBe("true");
    expect(dialog?.getAttribute("aria-labelledby")).toBe("accessible-modal-test-title");

    await act(async () => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
    });

    expect(document.body.querySelector("[role='dialog']")).toBeNull();
    expect(document.activeElement).toBe(triggerBtn);
  });

  it("F7 & F16: OffTopicSection renders explicit play and zoom buttons per card and accessible lightbox dialog", async () => {
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <MotionConfig reducedMotion="always">
          <ThemeProvider>
            <LanguageProvider>
              <OffTopicSection />
            </LanguageProvider>
          </ThemeProvider>
        </MotionConfig>
      );
    });

    const cards = Array.from(container.querySelectorAll("#offtopic .grid > div"));
    expect(cards.length).toBe(3);

    let firstZoomBtn: HTMLButtonElement | null = null;

    for (const card of cards) {
      const buttons = Array.from(card.querySelectorAll("button[type='button']")) as HTMLButtonElement[];
      const zoomBtn = buttons.find((b) =>
        /Ampliar|Enlarge|zoom/i.test((b.getAttribute("title") || "") + " " + (b.getAttribute("aria-label") || ""))
      );
      expect(zoomBtn).toBeDefined();
      if (!firstZoomBtn && zoomBtn) firstZoomBtn = zoomBtn;

      const playBtn = buttons.find((b) => b !== zoomBtn);
      expect(playBtn).toBeDefined();
    }

    await act(async () => {
      firstZoomBtn?.click();
    });

    const dialog = document.body.querySelector("[role='dialog']") as HTMLElement | null;
    expect(dialog).not.toBeNull();
    expect(dialog?.getAttribute("aria-modal")).toBe("true");

    await act(async () => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
    });

    expect(document.body.querySelector("[role='dialog']")).toBeNull();
  });

  it("F8 & F21: Main section components avoid low-contrast light-mode gradients, Sparkles icons, animate-ping, and animate-pulse", () => {
    const componentFiles = [
      "src/components/HeroSection.tsx",
      "src/components/Navbar.tsx",
      "src/components/SddSection.tsx",
      "src/components/AiCalloutBanner.tsx",
      "src/components/AboutSection.tsx",
      "src/components/ProjectsSection.tsx",
      "src/components/SkillsSection.tsx",
      "src/components/CareerEducationTimeline.tsx",
      "src/components/ExperienceTimeline.tsx",
      "src/components/EducationSection.tsx",
      "src/components/offtopic/OffTopicSection.tsx",
      "src/components/ContactSection.tsx",
      "src/components/Footer.tsx",
      "src/components/WelcomeScreen.tsx",
      "src/components/StarBackground.tsx",
    ];

    for (const relPath of componentFiles) {
      const src = readFile(relPath);
      expect(src, `${relPath} should not contain low-contrast from-primary via-cyan-400`).not.toContain(
        "from-primary via-cyan-400"
      );
      expect(src, `${relPath} should not contain low-contrast light-mode via-cyan-400 to-emerald-400`).not.toContain(
        "via-cyan-400 to-emerald-400"
      );
      expect(src, `${relPath} should not contain <Sparkles`).not.toContain("<Sparkles");
      expect(src, `${relPath} should not contain animate-ping`).not.toMatch(/\banimate-ping\b/);
      expect(src, `${relPath} should not contain animate-pulse`).not.toMatch(/\banimate-pulse\b/);
    }
  });

  it("F10: English locale renders without Spanish string leaks and es.json nav.education is 'Formación'", async () => {
    localStorage.setItem("user_lang", "en");

    const root = createRoot(container);
    await act(async () => {
      root.render(
        <MotionConfig reducedMotion="always">
          <ThemeProvider>
            <LanguageProvider>
              <Navbar />
              <SddSection />
              <ProjectsSection />
              <ContactSection />
            </LanguageProvider>
          </ThemeProvider>
        </MotionConfig>
      );
    });

    const textAndAria =
      (container.textContent || "") +
      " " +
      Array.from(container.querySelectorAll("[aria-label]"))
        .map((el) => el.getAttribute("aria-label") || "")
        .join(" ");

    expect(textAndAria).not.toContain("Alcance & Métricas");
    expect(textAndAria).not.toContain("Perfil profesional");
    expect(textAndAria).not.toContain("Repositorios, specs & commits");
    expect(textAndAria).not.toContain("Ver ficha detallada");

    const navbarSrc = readFile("src/components/Navbar.tsx");
    expect(navbarSrc).not.toContain('"Contraste"');

    const esJson = JSON.parse(readFile("src/i18n/es.json"));
    expect(esJson.nav.education).toBe("Formación");
  });

  it("F18: App renders a.skip-link[href='#main-content'] as first link and AboutSection implements ARIA tablist keyboard navigation", async () => {
    sessionStorage.setItem("welcome_seen", "1");

    const appRoot = createRoot(container);
    await act(async () => {
      appRoot.render(
        <MotionConfig reducedMotion="always">
          <App />
        </MotionConfig>
      );
    });

    const firstLink = container.querySelector("a");
    expect(firstLink).not.toBeNull();
    expect(firstLink?.getAttribute("href")).toBe("#main-content");
    expect(firstLink?.classList.contains("skip-link")).toBe(true);

    await act(async () => {
      appRoot.unmount();
    });

    document.body.innerHTML = "";
    container = document.createElement("div");
    document.body.appendChild(container);

    const aboutRoot = createRoot(container);
    await act(async () => {
      aboutRoot.render(
        <MotionConfig reducedMotion="always">
          <ThemeProvider>
            <LanguageProvider>
              <AboutSection />
            </LanguageProvider>
          </ThemeProvider>
        </MotionConfig>
      );
    });

    const tablist = container.querySelector("[role='tablist']");
    expect(tablist).not.toBeNull();

    const tabs = Array.from(tablist?.querySelectorAll("[role='tab']") || []) as HTMLElement[];
    expect(tabs.length).toBe(3);
    expect(tabs[0].getAttribute("aria-selected")).toBe("true");
    expect(tabs[1].getAttribute("aria-selected")).toBe("false");

    const tabpanel = container.querySelector("[role='tabpanel']");
    expect(tabpanel).not.toBeNull();

    await act(async () => {
      tabs[0].focus();
      tabs[0].dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    });

    expect(tabs[1].getAttribute("aria-selected")).toBe("true");
    expect(tabs[0].getAttribute("aria-selected")).toBe("false");
  });

  it("F19: ContactSection handles clipboard rejection gracefully and uses after:inset-0 full-card links", async () => {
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

    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: () => Promise.reject(new Error("Clipboard denied")),
      },
      writable: true,
      configurable: true,
    });

    const copyBtn = container.querySelector("#copy-email-btn") as HTMLButtonElement | null;
    expect(copyBtn).not.toBeNull();

    await act(async () => {
      copyBtn?.click();
      await Promise.resolve();
      await new Promise((r) => setTimeout(r, 20));
    });

    expect(copyBtn?.textContent).not.toMatch(/Copiado|Copied/i);

    const linkedinLink = container.querySelector(
      "#contact a[href*='linkedin.com']"
    ) as HTMLAnchorElement | null;
    const githubLink = container.querySelector(
      "#contact a[href*='github.com']"
    ) as HTMLAnchorElement | null;
    expect(linkedinLink).not.toBeNull();
    expect(githubLink).not.toBeNull();
    expect(linkedinLink?.className).toContain("after:inset-0");
    expect(githubLink?.className).toContain("after:inset-0");
  });

  it("F22: EducationSection renders Drones card without md:col-span-2", async () => {
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <ThemeProvider>
          <LanguageProvider>
            <EducationSection />
          </LanguageProvider>
        </ThemeProvider>
      );
    });

    const cards = Array.from(container.querySelectorAll("#education .grid > div"));
    const dronesCard = cards.find((el) => /A1\/A3|Drones/i.test(el.textContent || ""));
    expect(dronesCard).toBeDefined();
    expect(dronesCard?.className).not.toContain("md:col-span-2");
  });

  it("ProjectsSection renders zero Destacado/Featured badges on project cards", async () => {
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <MotionConfig reducedMotion="always">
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
      expect(article.textContent).not.toMatch(/Destacado|Featured|Destacat/i);
    }
  });

  it("EducationSection and CV files subtly clarify UPV coursework was not finalized", async () => {
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <ThemeProvider>
          <LanguageProvider>
            <EducationSection />
          </LanguageProvider>
        </ThemeProvider>
      );
    });

    expect(container.textContent).toContain("+80% cursado");
    expect(container.textContent).toContain("sin finalizar");

    await act(async () => {
      root.unmount();
    });

    localStorage.setItem("user_lang", "en");
    document.body.innerHTML = "";
    container = document.createElement("div");
    document.body.appendChild(container);

    const rootEn = createRoot(container);
    await act(async () => {
      rootEn.render(
        <ThemeProvider>
          <LanguageProvider>
            <EducationSection />
          </LanguageProvider>
        </ThemeProvider>
      );
    });

    expect(container.textContent).toContain("80%+ coursework");
    expect(container.textContent).toContain("not finalized");

    const cvMd = readFile("public/cv.md");
    const llmsFull = readFile("public/llms-full.txt");
    expect(cvMd).toContain("degree not finalized");
    expect(llmsFull).toBe(cvMd);
  });

  it("HeroSection Photo Modal renders clean dialog padding (p-6 sm:p-8) and max-h-[90vh]", async () => {
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <MotionConfig reducedMotion="always">
          <ThemeProvider>
            <LanguageProvider>
              <HeroSection />
            </LanguageProvider>
          </ThemeProvider>
        </MotionConfig>
      );
    });

    const avatarBtn = container.querySelector("button[aria-label*='Carlos Lara Albir']") as HTMLButtonElement | null;
    expect(avatarBtn).not.toBeNull();

    await act(async () => {
      avatarBtn?.click();
    });

    const dialog = document.body.querySelector("[role='dialog']") as HTMLElement | null;
    expect(dialog).not.toBeNull();
    expect(dialog?.className).toContain("p-6");
    expect(dialog?.className).toContain("sm:p-8");
    expect(dialog?.className).toContain("max-h-[90vh]");
  });

  it("ExperienceTimeline renders collapsed cards with company, role, tags, and expands/collapses details on click", async () => {
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <MotionConfig reducedMotion="always">
          <ThemeProvider>
            <LanguageProvider>
              <ExperienceTimeline />
            </LanguageProvider>
          </ThemeProvider>
        </MotionConfig>
      );
    });

    const toggleButtons = Array.from(
      container.querySelectorAll("#experience button[type='button'][aria-expanded]")
    ) as HTMLButtonElement[];
    expect(toggleButtons.length).toBe(5);

    for (const btn of toggleButtons) {
      expect(btn.getAttribute("aria-expanded")).toBe("false");
    }

    const avantioBtn = toggleButtons[0];
    expect(avantioBtn.textContent).toContain("Avantio");
    expect(avantioBtn.textContent).toContain("Node.js");
    expect(avantioBtn.textContent).toContain("TypeScript");
    expect(avantioBtn.textContent).toContain("MCP");
    expect(avantioBtn.textContent).toContain("Ver más");

    const panelId = avantioBtn.getAttribute("aria-controls") || "";
    expect(panelId).toBe("exp-panel-avantio");
    const panel = container.querySelector(`#${panelId}`) as HTMLElement | null;
    expect(panel).not.toBeNull();
    expect(panel?.getAttribute("aria-hidden")).toBe("true");
    expect(panel?.className).toContain("grid-rows-[0fr]");

    await act(async () => {
      avantioBtn.click();
    });

    expect(avantioBtn.getAttribute("aria-expanded")).toBe("true");
    expect(avantioBtn.textContent).toContain("Ver menos");
    expect(panel?.getAttribute("aria-hidden")).toBe("false");
    expect(panel?.className).toContain("grid-rows-[1fr]");

    await act(async () => {
      avantioBtn.click();
    });

    expect(avantioBtn.getAttribute("aria-expanded")).toBe("false");
    expect(avantioBtn.textContent).toContain("Ver más");
    expect(panel?.getAttribute("aria-hidden")).toBe("true");
    expect(panel?.className).toContain("grid-rows-[0fr]");
  });

  it("ExperienceTimeline Binn entry includes Cordova, osCommerce, PrestaShop, Magento, and WordPress in UI and CV files", async () => {
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <MotionConfig reducedMotion="always">
          <ThemeProvider>
            <LanguageProvider>
              <ExperienceTimeline />
            </LanguageProvider>
          </ThemeProvider>
        </MotionConfig>
      );
    });

    const binnBtn = container.querySelector(
      "#experience button[aria-controls='exp-panel-binn']"
    ) as HTMLButtonElement | null;
    const binnPanel = container.querySelector("#exp-panel-binn") as HTMLElement | null;
    expect(binnBtn).not.toBeNull();
    expect(binnPanel).not.toBeNull();

    for (const term of ["Cordova", "osCommerce", "PrestaShop", "Magento", "WordPress"]) {
      expect(binnBtn?.textContent).toContain(term);
      expect(binnPanel?.textContent).toContain(term);
    }

    const cvMd = readFile("public/cv.md");
    const llmsFull = readFile("public/llms-full.txt");
    for (const term of ["Cordova", "osCommerce", "PrestaShop", "Magento", "WordPress"]) {
      expect(cvMd).toContain(term);
    }
    expect(llmsFull).toBe(cvMd);
  });
});
