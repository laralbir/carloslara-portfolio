import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(__dirname, "..");

function readPublicFile(name: string): string {
  return fs.readFileSync(path.join(rootDir, "public", name), "utf-8");
}

describe("CV & LLM Profiles Parity and Keyword Alignment", () => {
  it("keeps public/cv.md and public/llms-full.txt 100% byte-identical", () => {
    const cvMd = readPublicFile("cv.md");
    const llmsFull = readPublicFile("llms-full.txt");
    expect(llmsFull).toBe(cvMd);
  });

  it("aligns cv.md keywords, Avantio AI adoption, and Featured Projects order with the portfolio", () => {
    const cvMd = readPublicFile("cv.md");

    // Target job titles & Core Competencies table alignment
    expect(cvMd).toMatch(/Target Job Titles:.*Agentic Engineer/);
    expect(cvMd).toContain("Google Antigravity");
    expect(cvMd).toContain("Harness Engineering");
    expect(cvMd).toContain("Kotlin");
    expect(cvMd).toContain("Jetpack Compose");
    expect(cvMd).toContain("Python");

    // Avoid duplicate GitHub Actions in AI & Developer Tooling row
    const aiRow = cvMd.split("\n").find((line) => line.startsWith("| **AI & Developer Tooling** |"));
    expect(aiRow).toBeDefined();
    expect(aiRow).not.toContain("GitHub Actions");
    expect(aiRow).toContain("Google Antigravity");
    expect(aiRow).toContain("Harness Engineering");

    // Avantio experience highlights Harness Engineering alongside SDD
    const avantioSection = cvMd.split("### Senior Backend Developer")[1]?.split("### Backend Programmer")[0] || "";
    expect(avantioSection).toContain("Harness Engineering");

    // Featured projects order matches carousel: Japan Travel Tools -> Ámbar -> warules-mcp -> Ext2Drive -> img2asciiIM -> MD GitHub Navigator
    const idxJapan = cvMd.indexOf("Japan Travel Tools");
    const idxAmbar = cvMd.indexOf("Ámbar");
    const idxWarules = cvMd.indexOf("warules-mcp");
    const idxExt2Drive = cvMd.indexOf("Ext2Drive");
    const idxImg2Ascii = cvMd.indexOf("img2asciiIM");
    const idxMdNav = cvMd.indexOf("MD GitHub Navigator");

    expect(idxJapan).toBeGreaterThan(-1);
    expect(idxAmbar).toBeGreaterThan(idxJapan);
    expect(idxWarules).toBeGreaterThan(idxAmbar);
    expect(idxExt2Drive).toBeGreaterThan(idxWarules);
    expect(idxImg2Ascii).toBeGreaterThan(idxExt2Drive);
    expect(idxMdNav).toBeGreaterThan(idxImg2Ascii);

    expect(cvMd).toContain("A1/A3");
    expect(cvMd).toContain("December 12, 2026");
  });

  it("keeps llms.txt accurate and links public open-source repositories", () => {
    const llmsTxt = readPublicFile("llms.txt");

    expect(llmsTxt).toMatch(/Target Roles:.*Agentic Engineer/);
    expect(llmsTxt).toContain("Harness Engineering");
    expect(llmsTxt).toContain("Google Antigravity");
    expect(llmsTxt).toContain("Kotlin");
    expect(llmsTxt).toContain("Jetpack Compose");
    expect(llmsTxt).toContain("Python");

    expect(llmsTxt).toContain("https://github.com/laralbir/japan-travel-tools");
    expect(llmsTxt).toContain("https://github.com/laralbir/warules-mcp");
    expect(llmsTxt).toContain("https://github.com/laralbir/ext2drive");
    expect(llmsTxt).toContain("https://github.com/laralbir/img2asciiIM");
    expect(llmsTxt).toContain("https://github.com/laralbir/md-gh-navigator");

    // Public GitHub link should not falsely list internal MCP servers as public repos
    expect(llmsTxt).not.toContain("Public source code, MCP servers, and open-source tooling.");
  });
});
