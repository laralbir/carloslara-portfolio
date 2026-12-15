import { describe, it, expect, beforeAll, beforeEach } from "vitest";
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "../src/context/LanguageContext";
import { ThemeProvider } from "../src/context/ThemeContext";
import App from "../src/App";

describe("CareerEducationTimeline (Unified Year-Based Infographic Chevron Timeline)", () => {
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
    localStorage.clear();
    sessionStorage.clear();
    localStorage.setItem("user_lang", "es");
    localStorage.setItem("user_theme", "light");
    window.location.hash = "";
  });

  async function renderTimeline(lang: "es" | "en" | "va" = "es") {
    localStorage.setItem("user_lang", lang);
    const { CareerEducationTimeline } = await import(
      "../src/components/CareerEducationTimeline"
    );
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <MotionConfig reducedMotion="always">
          <ThemeProvider>
            <LanguageProvider>
              <CareerEducationTimeline />
            </LanguageProvider>
          </ThemeProvider>
        </MotionConfig>
      );
    });
    return root;
  }

  it("renders strictly one 4-digit year per left-pointing chevron in descending order (2026 -> 2003)", async () => {
    await renderTimeline("es");

    const chevrons = Array.from(
      container.querySelectorAll("[data-testid='timeline-chevron']")
    ) as HTMLButtonElement[];

    const expectedYears = [
      "2026",
      "2018",
      "2016",
      "2015",
      "2014",
      "2012",
      "2010",
      "2006",
      "2005",
      "2003",
    ];
    expect(chevrons).toHaveLength(expectedYears.length);

    chevrons.forEach((btn, idx) => {
      const label = (btn.textContent || "").trim();
      expect(btn.getAttribute("data-year")).toBe(expectedYears[idx]);
      expect(label).toBe(expectedYears[idx]);
      expect(label).toMatch(/^\d{4}$/);
      expect(btn.getAttribute("aria-haspopup")).toBeNull();
      expect(btn.getAttribute("aria-label") || "").toContain(expectedYears[idx]);

      const pathEl = btn.querySelector("path[data-direction='left']");
      expect(pathEl).not.toBeNull();
      const d = pathEl?.getAttribute("d") || "";
      expect(d).toMatch(/^M 26 2 .* L 6 34 Z$/);
      if (idx < expectedYears.length - 1) {
        expect(d).toContain("L 210 34 L 230 66");
      } else {
        expect(d).toContain("L 230 2 L 230 66");
      }
    });
  });

  it("places dual-milestone years cleanly above/below their chevron with curved SVG connectors", async () => {
    await renderTimeline("es");

    const topCallouts = container.querySelectorAll("[data-position='top']");
    const bottomCallouts = container.querySelectorAll("[data-position='bottom']");
    const upConnectors = container.querySelectorAll("svg[data-connector='up']");
    const downConnectors = container.querySelectorAll("svg[data-connector='down']");

    expect(topCallouts.length + bottomCallouts.length).toBe(12);
    expect(upConnectors).toHaveLength(topCallouts.length);
    expect(downConnectors).toHaveLength(bottomCallouts.length);

    // Every callout renders an accessible + expand icon badge and removes verbose bottom scrollHint text
    const expandIcons = container.querySelectorAll("[data-testid='timeline-expand-icon']");
    expect(expandIcons).toHaveLength(12);
    for (const icon of Array.from(expandIcons)) {
      const btn = icon.closest("button");
      expect(btn?.getAttribute("aria-haspopup")).toBe("dialog");
      expect(btn?.getAttribute("aria-label") || "").toMatch(/Ampliar detalle de .+\(\d{4}\)/);
    }
    expect(container.textContent).not.toContain("Haz clic en cualquier hito");
    expect(container.textContent).not.toContain("Desliza para recorrer");
    expect(container.textContent).not.toContain("Experiencia Profesional");
    expect(container.textContent).not.toContain("Formación & Certificaciones");

    // Dual-milestone year 2026: aiDegree on top, drones on bottom
    expect(
      container.querySelector("[data-position='top'][data-milestone-id='aiDegree']")
    ).not.toBeNull();
    expect(
      container.querySelector("[data-position='bottom'][data-milestone-id='drones']")
    ).not.toBeNull();

    // Dual-milestone year 2015: blue on top, archeryJudge on bottom
    expect(
      container.querySelector("[data-position='top'][data-milestone-id='blue']")
    ).not.toBeNull();
    expect(
      container.querySelector("[data-position='bottom'][data-milestone-id='archeryJudge']")
    ).not.toBeNull();
  });

  it("filters accurately between All (12 milestones / 10 years), Career (6 / 6), and Education (6 / 5)", async () => {
    await renderTimeline("es");

    const filterAll = container.querySelector(
      "[data-testid='timeline-filter-all']"
    ) as HTMLButtonElement | null;
    const filterExp = container.querySelector(
      "[data-testid='timeline-filter-experience']"
    ) as HTMLButtonElement | null;
    const filterEdu = container.querySelector(
      "[data-testid='timeline-filter-education']"
    ) as HTMLButtonElement | null;

    expect(filterAll?.textContent).toContain("12");
    expect(filterExp?.textContent).toContain("6");
    expect(filterEdu?.textContent).toContain("6");
    expect(filterAll?.getAttribute("aria-pressed")).toBe("true");

    await act(async () => {
      filterExp?.click();
    });

    expect(filterExp?.getAttribute("aria-pressed")).toBe("true");
    const expYears = Array.from(
      container.querySelectorAll("[data-testid='timeline-chevron']")
    ).map((el) => el.getAttribute("data-year"));
    expect(expYears).toEqual(["2018", "2016", "2015", "2014", "2010", "2006"]);

    await act(async () => {
      filterEdu?.click();
    });

    expect(filterEdu?.getAttribute("aria-pressed")).toBe("true");
    const eduYears = Array.from(
      container.querySelectorAll("[data-testid='timeline-chevron']")
    ).map((el) => el.getAttribute("data-year"));
    expect(eduYears).toEqual(["2026", "2015", "2012", "2005", "2003"]);
    expect(
      container.querySelectorAll("[data-position='top'], [data-position='bottom']")
    ).toHaveLength(6);

    await act(async () => {
      filterAll?.click();
    });

    expect(filterAll?.getAttribute("aria-pressed")).toBe("true");
    expect(
      container.querySelectorAll("[data-testid='timeline-chevron']")
    ).toHaveLength(10);
  });

  it("does not render an inline detail box and opens AccessibleModal on milestone click with Prev/Next and Escape close", async () => {
    await renderTimeline("es");

    expect(container.querySelector("[data-testid='timeline-detail-panel']")).toBeNull();
    expect(document.body.querySelector("[role='dialog']")).toBeNull();

    // Clicking a year chevron (even a dual-milestone year like 2026) highlights it cleanly WITHOUT opening the modal
    const chevron2026 = container.querySelector(
      "[data-testid='timeline-chevron'][data-year='2026']"
    ) as HTMLButtonElement | null;
    expect(chevron2026).not.toBeNull();
    await act(async () => {
      chevron2026?.click();
    });
    expect(chevron2026?.getAttribute("aria-pressed")).toBe("true");
    expect(document.body.querySelector("[role='dialog']")).toBeNull();

    const clickCallout = async (id: string) => {
      const btn = container.querySelector(
        `[data-milestone-id='${id}'] button`
      ) as HTMLButtonElement | null;
      expect(btn, `Missing callout button for ${id}`).not.toBeNull();
      await act(async () => {
        btn?.click();
      });
    };

    const getDialog = () =>
      document.body.querySelector(
        "[data-testid='timeline-detail-modal'] [role='dialog']"
      ) as HTMLElement | null;

    // Click Avantio callout to open modal
    await clickCallout("avantio");
    const dialog = getDialog();
    expect(dialog).not.toBeNull();
    expect(dialog?.getAttribute("aria-modal")).toBe("true");
    expect(dialog?.className).toContain("p-6");
    expect(dialog?.className).toContain("sm:p-8");
    expect(dialog?.className).toContain("flex");
    expect(dialog?.className).toContain("flex-col");
    expect(dialog?.className).toContain("overflow-hidden");

    // Modal body handles overflow scrolling while header/labels and footer buttons stay fixed
    const modalBody = dialog?.querySelector(
      "[data-testid='timeline-modal-body']"
    ) as HTMLElement | null;
    expect(modalBody).not.toBeNull();
    expect(modalBody?.className).toContain("overflow-y-auto");
    expect(modalBody?.className).toContain("flex-1");
    expect(modalBody?.className).toContain("min-h-0");
    expect(modalBody?.textContent).toContain("Referente técnico de Conectividad");
    expect(modalBody?.textContent).not.toContain("Node.js");
    expect(modalBody?.querySelector("[data-testid='timeline-detail-prev']")).toBeNull();

    expect(dialog?.textContent).toContain("Avantio");
    expect(dialog?.textContent).toContain("Node.js");
    expect(dialog?.textContent).toContain("TypeScript");
    expect(dialog?.textContent).toContain("MCP");

    // Binn
    await clickCallout("binn");
    for (const term of ["Cordova", "osCommerce", "PrestaShop", "Magento", "WordPress"]) {
      expect(dialog?.textContent).toContain(term);
    }

    // UPV csDegree (ES)
    await clickCallout("csDegree");
    expect(dialog?.textContent).toContain("Informática de Sistemas");
    expect(dialog?.textContent).toContain("Tecnologías Web");
    expect(dialog?.textContent).toContain("+80% cursado");
    expect(dialog?.textContent).toContain("sin finalizar");

    // CSD Coach (2012) & Judge (2015)
    await clickCallout("archeryCoach");
    expect(dialog?.textContent).toContain("Entrenador");
    expect(dialog?.textContent).toContain("2012");
    expect(dialog?.textContent).toContain("Campeones Universitarios de España");

    await clickCallout("archeryJudge");
    expect(dialog?.textContent).toContain("Juez");
    expect(dialog?.textContent).toContain("2015");
    expect(dialog?.textContent).toContain("Campeones Universitarios de España");

    // Drones A1/A3
    await clickCallout("drones");
    expect(dialog?.textContent).toContain("A1/A3");
    expect(dialog?.textContent).toContain("12 dic 2026");

    // DAI 2003-2005
    await clickCallout("daiDegree");
    expect(dialog?.textContent).toContain("2003");
    expect(dialog?.textContent).toContain("2005");
    expect(dialog?.textContent).toContain("CFGS DAI");

    // Prev / Next modal buttons
    const prevBtn = dialog?.querySelector(
      "[data-testid='timeline-detail-prev']"
    ) as HTMLButtonElement | null;
    const nextBtn = dialog?.querySelector(
      "[data-testid='timeline-detail-next']"
    ) as HTMLButtonElement | null;
    expect(prevBtn).not.toBeNull();
    expect(nextBtn).not.toBeNull();

    await act(async () => {
      prevBtn?.click();
    });
    expect(dialog?.textContent).toContain("Informática de Sistemas");

    await act(async () => {
      nextBtn?.click();
    });
    expect(dialog?.textContent).toContain("CFGS DAI");

    // Escape closes modal
    await act(async () => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    expect(document.body.querySelector("[role='dialog']")).toBeNull();
  });

  it("supports keyboard navigation across year chevrons and #education hash in App", async () => {
    await renderTimeline("es");

    const getYearChevron = (year: string) =>
      container.querySelector(
        `[data-testid='timeline-chevron'][data-year='${year}']`
      ) as HTMLButtonElement;

    const chevron2018 = getYearChevron("2018");
    await act(async () => {
      chevron2018.focus();
      chevron2018.dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true })
      );
    });
    expect(getYearChevron("2016").getAttribute("aria-pressed")).toBe("true");

    await act(async () => {
      getYearChevron("2016").dispatchEvent(
        new KeyboardEvent("keydown", { key: "End", bubbles: true })
      );
    });
    expect(getYearChevron("2003").getAttribute("aria-pressed")).toBe("true");

    await act(async () => {
      getYearChevron("2003").dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true })
      );
    });
    expect(getYearChevron("2005").getAttribute("aria-pressed")).toBe("true");

    await act(async () => {
      getYearChevron("2005").dispatchEvent(
        new KeyboardEvent("keydown", { key: "Home", bubbles: true })
      );
    });
    expect(getYearChevron("2026").getAttribute("aria-pressed")).toBe("true");

    // Keyboard navigation keeps modal closed until click/activation
    expect(document.body.querySelector("[role='dialog']")).toBeNull();

    // Render full App with #education hash
    document.body.innerHTML = "";
    container = document.createElement("div");
    document.body.appendChild(container);
    sessionStorage.setItem("welcome_seen", "1");
    window.location.hash = "#education";

    const appRoot = createRoot(container);
    await act(async () => {
      appRoot.render(
        <MotionConfig reducedMotion="always">
          <App />
        </MotionConfig>
      );
    });

    expect(container.querySelector("#experience")).not.toBeNull();
    expect(container.querySelector("#education")).not.toBeNull();
    const filterEdu = container.querySelector(
      "[data-testid='timeline-filter-education']"
    );
    expect(filterEdu?.getAttribute("aria-pressed")).toBe("true");
  });

  it("renders English and Valencian locales cleanly without raw keys or Spanish leaks", async () => {
    const enRoot = await renderTimeline("en");

    const filterAll = container.querySelector(
      "[data-testid='timeline-filter-all']"
    );
    const filterExp = container.querySelector(
      "[data-testid='timeline-filter-experience']"
    );
    const filterEdu = container.querySelector(
      "[data-testid='timeline-filter-education']"
    );

    expect(filterAll?.textContent).toContain("All");
    expect(filterExp?.textContent).toContain("Career");
    expect(filterEdu?.textContent).toContain("Education");

    const enChevrons = Array.from(
      container.querySelectorAll("[data-testid='timeline-chevron']")
    ).map((el) => (el.textContent || "").trim());
    expect(enChevrons).toEqual([
      "2026",
      "2018",
      "2016",
      "2015",
      "2014",
      "2012",
      "2010",
      "2006",
      "2005",
      "2003",
    ]);

    const enText = container.textContent || "";
    expect(enText).not.toContain("timeline.");
    expect(enText).not.toContain("Entrenador");

    // UPV unfinished check in EN modal
    const csBtn = container.querySelector(
      "[data-milestone-id='csDegree'] button"
    ) as HTMLButtonElement | null;
    await act(async () => {
      csBtn?.click();
    });
    const dialog = document.body.querySelector("[role='dialog']") as HTMLElement | null;
    expect(dialog).not.toBeNull();
    expect(dialog?.textContent).toContain("Web Technologies");
    expect(dialog?.textContent).toContain("80%+ coursework");
    expect(dialog?.textContent).toContain("not finalized");

    await act(async () => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    await act(async () => {
      enRoot.unmount();
    });

    // Check Valencian locale
    document.body.innerHTML = "";
    container = document.createElement("div");
    document.body.appendChild(container);
    await renderTimeline("va");

    const vaText = container.textContent || "";
    expect(vaText).toContain("Trajectòria");
    expect(vaText).toContain("Jutge Nacional");
    expect(vaText).not.toContain("timeline.");
  });
});
