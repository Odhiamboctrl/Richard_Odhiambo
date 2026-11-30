// Confirms no copy was dropped between docs/design/*.dc.html and content/*.ts.
// Collects every visible text node and aria-label in the design markup, plus every string in the
// design's data functions, and checks each one appears in the content files.
// Usage: node scripts/verify-copy.mjs   (exits 1 and lists missing strings on failure)
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const DESIGN = "docs/design";
const CONTENT = "content";

// Strings that intentionally live in components, not content files.
const ALLOWED = new Set([
  "mcp://", // prefix rendered by SystemsMap before the system id
  "_", // console blinking cursor
]);
// Design copy Richard removed or rewrote (2026-11-30). Starts with the "Quick facts" marquee.
const REMOVED = new Set([
  "Quick facts",
  "Rooted in Nairobi",
  "Working remotely",
  "Claude and MCP",
  "Evals before demos",
  "ISO/IEC 42001 certified",
  "Built for financial services",
  "TensorFlow and PyTorch",
  "Python and SQL",
  // Footer credit line, removed at Richard's request (2026-11-30).
  "Designed with Claude, built with Claude Code.",
  // Rewritten at Richard's request (2026-11-30): "AI workflows" instead of "Claude skills",
  // RAG pipelines added, About copy expanded from his CV.
  "Agentic workflows, MCP integrations and evals on Claude, built for financial services, where every figure has to trace back to its source.",
  "I’m an AI engineer with three years in data science, machine learning and AI automation. Today I build Claude skills, Model Context Protocol (MCP) integrations, and the evals that decide when they ship, for a consultancy serving financial services.",
  "Before LLMs, I trained TensorFlow and PyTorch models for VAT fraud detection and compliance risk scoring at the Kenya Revenue Authority. Before that, I built data pipelines and statistical models for health research.",
  "Seeded-defect evals, backtests and crosswalks against real project files before a skill reaches anyone.",
  "production Claude skills in the shared library I contribute to",
  "The part I like most is the gap between a working demo and something a regulated business will rely on: seeded-defect evals, approval gates before any write, and outputs where every number cites its source.",
  "Developed agentic skills for presales and delivery, including risk and readiness assessment, Salesforce org assessments, proposal generation and presales documentation.",
]);
// Non-copy values in the design data.
const IGNORE = [/\.dc\.html/, /^#[0-9a-f]{3,8}$/i, /^(org|risk|est|ai|flyrank|kra|alhp|kemri)$/];

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");

function markupStrings(html) {
  const body = html
    .slice(html.indexOf("<x-dc>"), html.indexOf("</x-dc>"))
    .replace(/<helmet>[\s\S]*?<\/helmet>/, "");
  const out = [];
  for (const m of body.matchAll(/>([^<]+)</g)) {
    for (const part of m[1].split(/\{\{[^}]*\}\}/)) {
      const t = decode(part).trim();
      if (t) out.push(t);
    }
  }
  for (const m of body.matchAll(/aria-label="([^"{]+)"/g)) out.push(decode(m[1]).trim());
  return out;
}

function dataStrings(html) {
  const src = html.slice(html.indexOf("class Component"), html.lastIndexOf("</script>"));
  class DCLogic {}
  const Component = new Function("DCLogic", `return (${src})`)(DCLogic);
  const c = new Component();
  const values = [];
  if (c.agents) values.push(c.agents(), c.roleData());
  if (c.data) values.push(c.data());
  // Arrays declared inside renderVals (C, N, P, ARC, CASES)
  for (const name of ["ARC", "C", "N", "P", "CASES"]) {
    const i = src.indexOf(`const ${name} = [`);
    if (i < 0) continue;
    let j = src.indexOf("[", i);
    let depth = 0;
    let k = j;
    for (; k < src.length; k++) {
      if (src[k] === "[") depth++;
      else if (src[k] === "]" && --depth === 0) break;
    }
    values.push(new Function(`return ${src.slice(j, k + 1)}`)());
  }
  const out = [];
  const walk = (v) => {
    if (typeof v === "string") out.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  values.forEach(walk);
  return out;
}

function contentCorpus(dir) {
  let text = "";
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) text += contentCorpus(p);
    else if (p.endsWith(".ts")) text += readFileSync(p, "utf8");
  }
  return text;
}

// Content files store strings as JS literals; unescape so they compare like rendered text.
const corpus = contentCorpus(CONTENT).replace(/\\n/g, "\n").replace(/\\"/g, '"').replace(/\\'/g, "'");

let checked = 0;
const missing = [];
for (const file of readdirSync(DESIGN).filter((f) => f.endsWith(".dc.html"))) {
  const html = readFileSync(join(DESIGN, file), "utf8");
  const strings = new Set([...markupStrings(html), ...dataStrings(html)]);
  for (const s of strings) {
    if (ALLOWED.has(s) || REMOVED.has(s) || IGNORE.some((re) => re.test(s))) continue;
    checked++;
    if (!corpus.includes(s)) missing.push(`${file}: ${JSON.stringify(s)}`);
  }
}

if (missing.length) {
  console.error(
    `verify-copy: ${missing.length} design string(s) missing from content/:\n  ${missing.join("\n  ")}`,
  );
  process.exit(1);
}
console.log(`verify-copy: all ${checked} design strings found in content/`);
