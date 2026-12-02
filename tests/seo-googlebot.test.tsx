import { describe, it, expect, beforeAll, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";

const rootDir = path.resolve(__dirname, "..");

function readFile(relPath: string): string {
  return fs.readFileSync(path.join(rootDir, relPath), "utf-8");
}

describe("Googlebot Indexing, Sitemap & Technical SEO", () => {
  let container: HTMLDivElement;
  let originalUserAgentDescriptor: PropertyDescriptor | undefined;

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
    originalUserAgentDescriptor = Object.getOwnPropertyDescriptor(Navigator.prototype, "userAgent");
    document.body.innerHTML = "";
    container = document.createElement("div");
    document.body.appendChild(container);
    localStorage.setItem("user_lang", "es");
    localStorage.setItem("user_theme", "light");
    window.history.replaceState({}, "", "/");
  });

  afterEach(() => {
    if (originalUserAgentDescriptor) {
      Object.defineProperty(Navigator.prototype, "userAgent", originalUserAgentDescriptor);
    }
    delete (navigator as any).userAgent;
  });

  it("provides a valid public/sitemap.xml matching robots.txt declarations", () => {
    const robotsTxt = readFile("public/robots.txt");
    expect(robotsTxt).toContain("Allow: /");
    expect(robotsTxt).toContain("Sitemap: https://carloslara.dev/sitemap.xml");

    const sitemapPath = path.join(rootDir, "public", "sitemap.xml");
    expect(fs.existsSync(sitemapPath)).toBe(true);

    const sitemap = fs.readFileSync(sitemapPath, "utf-8");
    expect(sitemap).toContain("http://www.sitemaps.org/schemas/sitemap/0.9");
    expect(sitemap).toContain("<loc>https://carloslara.dev/</loc>");
    expect(sitemap).toContain("<loc>https://carloslara.dev/cv.md</loc>");
    expect(sitemap).toContain("<loc>https://carloslara.dev/llms.txt</loc>");
    expect(sitemap).toContain("<loc>https://carloslara.dev/llms-full.txt</loc>");
  });

  it("configures canonical URL, robots meta, og:image:alt, noscript fallback, updated JSON-LD, and removes no-store in index.html", () => {
    const html = readFile("index.html");

    expect(html).toContain('<link rel="canonical" href="https://carloslara.dev/">');
    expect(html).toContain('<meta name="robots" content="index, follow, max-image-preview:large">');
    expect(html).toContain('<meta name="google-site-verification" content="qJtj8Mlvr7_Lxyp9kapJML9qwNkwq5_NsWShNjVwuJ4" />');
    expect(html).toContain('property="og:image:alt"');
    expect(html).toContain('property="og:locale"');

    // No bfcache-breaking no-store meta directives
    expect(html).not.toContain('http-equiv="Cache-Control"');
    expect(html).not.toContain('http-equiv="Pragma"');
    expect(html).not.toContain('http-equiv="Expires"');

    // Parse JSON-LD structured data cleanly
    const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    expect(ldMatch).not.toBeNull();
    const jsonLd = JSON.parse(ldMatch![1]);
    const person = jsonLd["@graph"].find((item: any) => item["@type"] === "Person");
    expect(person).toBeDefined();
    expect(person.description).toContain("Harness Engineering");
    expect(person.knowsAbout).toContain("Harness Engineering");
    expect(person.knowsAbout).toContain("Google Antigravity");
    expect(person.knowsAbout).toContain("Kotlin");
    expect(person.knowsAbout).toContain("Jetpack Compose");
    expect(person.knowsAbout).toContain("Python");

    // Semantic <noscript> fallback for JS-disabled crawlers
    const noscriptMatch = html.match(/<noscript>([\s\S]*?)<\/noscript>/);
    expect(noscriptMatch).not.toBeNull();
    const noscriptContent = noscriptMatch![1];
    expect(noscriptContent).toContain("Carlos Lara Albir");
    expect(noscriptContent).toContain("Harness Engineering");
    expect(noscriptContent).toContain("/cv.md");
    expect(noscriptContent).toContain("/llms.txt");
  });

  it("mounts <main id='main-content'> immediately on frame 1 even before WelcomeScreen finishes", async () => {
    const { App } = await import("../src/App");
    const root = createRoot(container);

    await act(async () => {
      root.render(
        <MotionConfig reducedMotion="always">
          <App />
        </MotionConfig>
      );
    });

    const main = container.querySelector("main#main-content");
    expect(main).not.toBeNull();
    expect(main?.textContent).toContain("Japan Travel Tools");
    expect(main?.textContent).toContain("SDD & HARNESS ENGINEERING");
  });

  it("automatically skips the WelcomeScreen overlay when visited by Googlebot", async () => {
    Object.defineProperty(navigator, "userAgent", {
      value: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
      configurable: true,
    });

    const { App } = await import("../src/App");
    const root = createRoot(container);

    await act(async () => {
      root.render(
        <MotionConfig reducedMotion="always">
          <App />
        </MotionConfig>
      );
    });

    const main = container.querySelector("main#main-content");
    expect(main).not.toBeNull();

    // WelcomeScreen skip button should NOT be rendered for Googlebot
    const skipBtn = Array.from(container.querySelectorAll("button")).find(
      (b) => b.getAttribute("aria-label") === "Saltar" || b.getAttribute("aria-label") === "Skip"
    );
    expect(skipBtn).toBeUndefined();
  });
});
