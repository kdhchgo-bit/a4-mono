import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const samplePath = path.join(repoRoot, "sample.html");
const skillPath = path.join(repoRoot, "SKILL.md");

const sample = fs.readFileSync(samplePath, "utf8");
const skill = fs.readFileSync(skillPath, "utf8");
const failures = [];

function requireText(source, label, fragment) {
    if (!source.includes(fragment)) {
        failures.push(label + " is missing: " + fragment);
    }
}

[
    ["A4 page declaration", "@page"],
    ["A4 portrait size", "size: A4 portrait"],
    ["6mm print margin", "margin: 6mm"],
    ["physical page width", "--page-width: 198mm"],
    ["physical page height", "--page-height: 285mm"],
    ["panel break avoidance", "break-inside: avoid"],
    ["legacy panel break avoidance", "page-break-inside: avoid"],
    ["panel flex shrink guard", "flex: 0 0 auto"],
    ["non-clipping overflow policy", "overflow: visible"],
    ["long-value wrapping", "overflow-wrap: anywhere"],
    ["flex shrink guard", "min-width: 0"],
    ["font readiness check", "document.fonts.ready"],
    ["height preflight", "scrollHeight"],
    ["print action", "window.print()"],
    ["print-only control rule", "@media print"],
    ["screen control class", ".screen-only"],
    ["fixed table layout", "table-layout: fixed"],
    ["repeating table header", "display: table-header-group"],
    ["last-page break rule", ".a4-page:last-child"],
].forEach(([label, fragment]) => requireText(sample, label, fragment));

[
    ["skill page-unit rule", ".a4-page"],
    ["skill panel rule", "패널 분할 금지"],
    ["skill overflow rule", "overflow: hidden"],
    ["skill QA command", "scripts/validate.mjs"],
    ["skill domain scope", "도메인 내용 규칙은 정의하지 않으며"],
].forEach(([label, fragment]) => requireText(skill, label, fragment));

if (!/<section\s+class="a4-page"/.test(sample)) {
    failures.push("sample must contain at least one explicit .a4-page section");
}

if (!/<section\s+class="panel section-box"/.test(sample)) {
    failures.push("sample must contain a panel section using the compatibility class");
}

if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(sample)) {
    failures.push("sample must not require an external Google Fonts request");
}

const emojiPattern = /[\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
if (emojiPattern.test(sample)) {
    failures.push("sample contains an emoji or decorative symbol");
}

const backgroundValues = [...sample.matchAll(/background(?:-color)?\s*:\s*([^;{}]+)/gi)]
    .map((match) => match[1].trim().toLowerCase());
const nonWhiteBackgrounds = backgroundValues.filter(
    (value) => !value.includes("var(--paper)") && !/\bwhite\b|#fff(?:fff)?\b/.test(value),
);
if (nonWhiteBackgrounds.length > 0) {
    failures.push("sample contains a non-white background: " + nonWhiteBackgrounds.join(", "));
}

if (failures.length > 0) {
    console.error("a4-mono validation failed:");
    failures.forEach((failure) => console.error("- " + failure));
    process.exitCode = 1;
} else {
    console.log("a4-mono validation passed: sample and page/panel contracts are present.");
}
