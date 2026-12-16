/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");

const TARGET_ROOT = path.resolve(__dirname, "..");
const PARENT_DIR = path.resolve(TARGET_ROOT, "..");

function discoverSiblingRepos() {
  const siblings = [];
  if (!fs.existsSync(PARENT_DIR)) return siblings;

  for (const entry of fs.readdirSync(PARENT_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const fullDir = path.join(PARENT_DIR, entry.name);
    if (path.resolve(fullDir) === path.resolve(TARGET_ROOT)) continue;
    if (fs.existsSync(path.join(fullDir, "package.json"))) {
      siblings.push({ name: entry.name, dir: fullDir });
    }
  }
  return siblings;
}

function walkFiles(dir, exts = [".ts", ".tsx"]) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (exts.includes(path.extname(entry.name))) {
      results.push(full);
    }
  }
  return results;
}

function isLikelyCodeOrCss(str) {
  if (!str || !str.includes(" ")) return true;
  if (/^(https?:\/\/|\/images\/|mailto:|tel:|linear-gradient)/.test(str)) return true;
  if (/^[Mm]\s*-?\d/.test(str)) return true;
  if (/(bg-|text-|px-|py-|mx-|my-|flex|grid|rounded-|border-|shadow-|hover:|focus:|sm:|md:|lg:|xl:)/.test(str)) {
    return true;
  }
  return false;
}

function extractVisibleText(source) {
  const code = source
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, " ")
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/\/\/.*$/gm, " ")
    .replace(
      /\b(className|d|viewBox|strokeWidth|strokeLinecap|strokeLinejoin|fill|stroke|sizes|href|src|id|name|htmlFor|type|method|action|referrerPolicy|target|rel|style)=\s*(?:"[^"]*"|'[^']*'|\{[^}]*\})/g,
      " "
    );

  const chunks = [];
  const jsxTextRe = />([^<>{]+)</g;
  let m;
  while ((m = jsxTextRe.exec(code)) !== null) {
    const t = m[1].trim();
    if (t) chunks.push(t);
  }

  const strRe = /(["'`])((?:\\.|(?!\1)[\s\S])*?)\1/g;
  while ((m = strRe.exec(code)) !== null) {
    const raw = m[2].replace(/\$\{[^}]+\}/g, " ").trim();
    if (!isLikelyCodeOrCss(raw)) {
      chunks.push(raw);
    }
  }

  return chunks
    .join(" ")
    .replace(/&amp;/g, "and")
    .replace(/&apos;/g, "'")
    .replace(/&ldquo;|&rdquo;|&lsquo;|&rsquo;/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getShingles(text, size = 5) {
  const words = text.split(" ").filter(Boolean);
  const set = new Set();
  if (words.length < size) return set;
  for (let i = 0; i <= words.length - size; i++) {
    set.add(words.slice(i, i + size).join(" "));
  }
  return set;
}

function buildReferenceShingles(refs) {
  const refSets = {};
  const allRef = new Set();
  for (const ref of refs) {
    const files = [
      ...walkFiles(path.join(ref.dir, "app")),
      ...walkFiles(path.join(ref.dir, "components")),
      ...walkFiles(path.join(ref.dir, "lib")),
      ...walkFiles(path.join(ref.dir, "src")),
    ];
    const s = new Set();
    for (const f of files) {
      const text = extractVisibleText(fs.readFileSync(f, "utf8"));
      for (const sh of getShingles(text, 5)) {
        s.add(sh);
        allRef.add(sh);
      }
    }
    refSets[ref.name] = { count: files.length, shingles: s };
  }
  return { refSets, allRef };
}

function main() {
  const refs = discoverSiblingRepos();
  const { refSets, allRef } = buildReferenceShingles(refs);
  console.log(`Discovered ${refs.length} sibling reference projects with package.json:`);
  for (const [name, info] of Object.entries(refSets)) {
    console.log(`  - ${name}: ${info.count} files, ${info.shingles.size} unique 5-word shingles`);
  }
  console.log("");

  const targetFiles = [
    ...walkFiles(path.join(TARGET_ROOT, "app")),
    ...walkFiles(path.join(TARGET_ROOT, "components")),
    ...walkFiles(path.join(TARGET_ROOT, "lib")),
  ];

  let anyFailed = false;
  const rows = [];

  for (const file of targetFiles) {
    const rel = path.relative(TARGET_ROOT, file).replace(/\\/g, "/");
    const text = extractVisibleText(fs.readFileSync(file, "utf8"));
    const shingles = getShingles(text, 5);
    if (shingles.size === 0) {
      rows.push({ rel, total: 0, matched: 0, pct: 0, topRef: "-", topPct: 0 });
      continue;
    }

    let matchedUnion = 0;
    for (const sh of shingles) {
      if (allRef.has(sh)) matchedUnion++;
    }

    let topRef = "-";
    let topCount = 0;
    for (const [name, info] of Object.entries(refSets)) {
      let c = 0;
      for (const sh of shingles) {
        if (info.shingles.has(sh)) c++;
      }
      if (c > topCount) {
        topCount = c;
        topRef = name;
      }
    }

    const pct = (matchedUnion / shingles.size) * 100;
    const topPct = (topCount / shingles.size) * 100;
    if (pct >= 10) anyFailed = true;

    rows.push({ rel, total: shingles.size, matched: matchedUnion, pct, topRef, topPct });
  }

  rows.sort((a, b) => b.pct - a.pct);

  for (const r of rows) {
    const status = r.pct < 10 ? "PASS" : "FAIL";
    console.log(
      `${status.padEnd(4)} | ${r.pct.toFixed(2).padStart(6)}% (top: ${r.topRef} ${r.topPct
        .toFixed(1)
        .padStart(5)}%) | ${String(r.matched).padStart(3)}/${String(r.total).padStart(3)} shingles | ${r.rel}`
    );
  }

  const failing = rows.filter((r) => r.pct >= 10);
  console.log(`\nSummary: ${rows.length - failing.length}/${rows.length} files < 10% overlap.`);
  if (anyFailed) {
    process.exitCode = 1;
  }
}

main();
