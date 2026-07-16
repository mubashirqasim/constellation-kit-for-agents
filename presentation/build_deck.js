/* constellation-kit — overview deck (generated with pptxgenjs).
 *
 * The whole toolkit at a glance: what it is, the load-bearing ideas, the three project shapes,
 * contracts, reconnaissance, scoped guidance, guardrails, and the new/existing workflow.
 * Project-agnostic - no private/project data (the kit is public-facing).
 *
 * Run:  node presentation/build_deck.js
 * Needs pptxgenjs (local node_modules or a global install). No other deps - icons are drawn
 * with shapes/glyphs, so this script stays light and easy to keep up to date.
 * Output: presentation/Constellation_Kit_Overview.pptx
 *
 * LIVING DOCS: when the kit changes materially (an idea, a topology, the hub shape, the
 * workflow), update this deck AND ../project_chart.html in the same commit.
 */
const path = require("path");
const { execSync } = require("child_process");

function loadPptx() {
  try { return require("pptxgenjs"); } catch (_) {}
  try { return require(path.join(execSync("npm root -g").toString().trim(), "pptxgenjs")); }
  catch (_) { throw new Error("pptxgenjs not found - install it: npm i -g pptxgenjs (or npm i -D pptxgenjs)"); }
}
const pptxgen = loadPptx();

/* ── palette (constellation: GitHub-dark + purple/star accents) ── */
const C = {
  bg: "0D1117", panel: "161B22", panelHi: "1C2230", border: "30363D",
  ink: "F0F6FC", body: "C9D1D9", muted: "8B949E", faint: "6E7681",
  purple: "D2A8FF", blue: "58A6FF", green: "3FB950", gold: "E3B341",
  red: "F85149", teal: "56D4DD", code: "7EE787",
};
const HFONT = "Consolas";
const BFONT = "Calibri";
const W = 13.333, H = 7.5;
const UPDATED = "Updated 15 July 2026";

const P = new pptxgen();
P.layout = "LAYOUT_WIDE";
P.author = "constellation-kit";
P.title = "constellation-kit — Overview";

let pageNum = 0;
function newSlide() { const s = P.addSlide(); s.background = { color: C.bg }; pageNum++; return s; }
function footer(s) {
  s.addText(String(pageNum).padStart(2, "0"), { x: W - 0.85, y: H - 0.42, w: 0.55, h: 0.3, fontFace: HFONT, fontSize: 9, color: C.faint, align: "right", margin: 0 });
  s.addText("constellation-kit  ·  the toolkit", { x: 0.65, y: H - 0.42, w: 5.0, h: 0.3, fontFace: HFONT, fontSize: 9, color: C.faint, margin: 0 });
}
function header(s, num, label, titleText) {
  s.addText(`// ${num} · ${label}`, { x: 0.66, y: 0.36, w: 11, h: 0.3, fontFace: HFONT, fontSize: 12, color: C.purple, charSpacing: 2, margin: 0 });
  s.addText(titleText, { x: 0.63, y: 0.66, w: 12.1, h: 0.62, fontFace: HFONT, fontSize: 25, bold: true, color: C.ink, margin: 0 });
}
function panel(s, x, y, w, h, accent = C.purple, fill = C.panel) {
  s.addShape("rect", { x, y, w, h, fill: { color: fill }, line: { color: C.border, width: 0.75 } });
  s.addShape("rect", { x, y, w: 0.06, h, fill: { color: accent } });
}
function panelTitle(s, x, y, w, text, color) {
  s.addText(text, { x: x + 0.22, y: y + 0.16, w: w - 0.4, h: 0.36, fontFace: BFONT, fontSize: 15, bold: true, color, margin: 0 });
}
function chip(s, x, y, w, text, color = C.blue) {
  s.addShape("roundRect", { x, y, w, h: 0.34, rectRadius: 0.17, fill: { color: C.panelHi }, line: { color: C.border, width: 0.75 } });
  s.addText(text, { x, y, w, h: 0.34, fontFace: HFONT, fontSize: 10, color, align: "center", valign: "middle", margin: 0 });
}
function bullets(s, items, x, y, w, h, fontSize = 13) {
  const runs = items.map((t) => ({ text: t, options: { bullet: { indent: 14 }, breakLine: true } }));
  s.addText(runs, { x, y, w, h, fontFace: BFONT, fontSize, color: C.body, paraSpaceAfter: 9, margin: 0, valign: "top" });
}
function kpi(s, x, y, w, h, num, label, color) {
  panel(s, x, y, w, h, color);
  s.addText(num, { x: x + 0.2, y: y + 0.18, w: w - 0.4, h: 0.74, fontFace: HFONT, fontSize: 28, bold: true, color, margin: 0 });
  s.addText(label, { x: x + 0.22, y: y + 0.96, w: w - 0.44, h: h - 1.02, fontFace: BFONT, fontSize: 11, color: C.muted, margin: 0, valign: "top" });
}
function code(s, x, y, w, text, color = C.code) {
  s.addText(text, { x, y, w, h: 0.3, fontFace: HFONT, fontSize: 11, color, margin: 0 });
}

/* ════════════════ 1 — TITLE ════════════════ */
{
  const s = newSlide();
  s.addShape("rect", { x: 0, y: 0, w: W, h: 0.16, fill: { color: C.purple } });
  s.addText([
    { text: "CONSTELLATION", options: { color: C.ink } },
    { text: "-KIT", options: { color: C.purple } },
  ], { x: 0.5, y: 1.95, w: W - 1, h: 0.95, fontFace: HFONT, fontSize: 42, bold: true, align: "center", charSpacing: 3, margin: 0 });
  s.addText("A connected guidance layer for agentic coding - new or existing", { x: 0.5, y: 3.0, w: W - 1, h: 0.45, fontFace: BFONT, fontSize: 19, color: C.body, align: "center", margin: 0 });
  s.addText("AGENTS.md-first  ·  three project shapes  ·  owned contracts  ·  living memory  ·  MIT licensed", { x: 0.5, y: 3.55, w: W - 1, h: 0.35, fontFace: HFONT, fontSize: 12, color: C.muted, align: "center", margin: 0 });
  const chips = [["simple repo", C.green], ["single-repo", C.teal], ["multi-repo", C.blue], ["new + existing", C.purple]];
  const cw = 2.6, gap = 0.2, total = chips.length * cw + (chips.length - 1) * gap;
  let tx = (W - total) / 2;
  chips.forEach(([t, col]) => { chip(s, tx, 4.5, cw, t, col); tx += cw + gap; });
  s.addText("Toolkit overview   ·   " + UPDATED, { x: 0.5, y: 6.5, w: W - 1, h: 0.35, fontFace: HFONT, fontSize: 11, color: C.faint, align: "center", margin: 0 });
}

/* ════════════════ 2 — WHAT IS IT ════════════════ */
{
  const s = newSlide();
  header(s, "01", "THE BIG PICTURE", "What is constellation-kit?");
  panel(s, 0.65, 1.65, 6.55, 5.1, C.purple);
  s.addText([
    { text: "A shared project nervous system for agentic coding. ", options: { color: C.purple, bold: true } },
    { text: "Use one canonical AGENTS.md; keep a simple repo simple; add scopes only where commands, ownership, data or risk differ; add a docs hub only when multiple components create real routing and contract questions. Existing projects are inspected and merged, not redesigned by assumption.", options: {} },
  ], { x: 0.95, y: 1.95, w: 6.0, h: 1.7, fontFace: BFONT, fontSize: 15.5, color: C.ink, margin: 0, valign: "top" });
  bullets(s, [
    "METHODOLOGY.md - the pattern, project-agnostic (read once).",
    "INTAKE.md - reconnaissance for existing projects and an interview for new ones.",
    "templates/ - simple repo, scoped guide, single-repo root, hub, and component skeletons.",
    "The apply-constellation skill maps, merges or generates the smallest truthful guidance layer.",
  ], 0.95, 3.75, 5.95, 2.9, 13);
  const stats = [
    ["3", "project shapes", C.blue],
    ["4", "files in a lite hub", C.green],
    ["2", "paths (new / existing)", C.gold],
    ["1", "hop to the right context", C.teal],
  ];
  const gx = 7.5, gy = 1.65, gw = 2.55, gh = 2.45, gp = 0.2;
  stats.forEach(([n, l, c], i) => kpi(s, gx + (i % 2) * (gw + gp), gy + Math.floor(i / 2) * (gh + gp), gw, gh, n, l, c));
  footer(s);
}

/* ════════════════ 3 — THE LOAD-BEARING IDEAS ════════════════ */
{
  const s = newSlide();
  header(s, "02", "THE PATTERN", "Six load-bearing ideas");
  const cards = [
    ["Decompose", C.purple, "By independent lifecycle, not tech. Name parts by role - producer, consumer, engine, worker, library, hub. Polyglot by design."],
    ["Contracts", C.gold, "The only coupling. Each talking pair: an interface, a direction, exactly one owner, an enforcement. Everything else is private."],
    ["Routing", C.blue, "\"Which part does this belong to?\" A scannable table sends any task to the right repo + files; cross-contract rows marked both."],
    ["Docs standard", C.green, "AGENTS.md is canonical and agent-neutral. Provider files are pointers; nearest scope specializes local rules."],
    ["Guardrails", C.red, "For sensitive domains, 3-5 hard rules at the top: never publish/push/file without approval; every figure traces to a source."],
    ["Living docs", C.teal, "Part of done: a change isn't complete until the docs it invalidated are fixed in the same commit. Stale docs mislead."],
  ];
  const cw = 3.86, ch = 2.3, gx = 0.65, gy = 1.7, gpx = 0.22, gpy = 0.22;
  cards.forEach(([t, c, d], i) => {
    const x = gx + (i % 3) * (cw + gpx), y = gy + Math.floor(i / 3) * (ch + gpy);
    panel(s, x, y, cw, ch, c);
    s.addText(`${i + 1} · ${t}`, { x: x + 0.2, y: y + 0.16, w: cw - 0.36, h: 0.36, fontFace: HFONT, fontSize: 13, bold: true, color: c, margin: 0 });
    s.addText(d, { x: x + 0.22, y: y + 0.62, w: cw - 0.42, h: ch - 0.75, fontFace: BFONT, fontSize: 12, color: C.body, margin: 0, valign: "top" });
  });
  footer(s);
}

/* ════════════════ 4 — THE ANATOMY ════════════════ */
{
  const s = newSlide();
  header(s, "03", "FOR MULTI-PART SYSTEMS", "A hub and its siblings");
  // hub
  panel(s, 3.9, 1.65, 5.5, 1.5, C.purple);
  s.addText("THE HUB · docs only", { x: 4.1, y: 1.8, w: 5.1, h: 0.3, fontFace: HFONT, fontSize: 10, color: C.purple, charSpacing: 1, margin: 0 });
  s.addText("<project>_meta  /  _meta", { x: 4.1, y: 2.12, w: 5.1, h: 0.35, fontFace: HFONT, fontSize: 15, bold: true, color: C.ink, margin: 0 });
  s.addText("AGENTS.md · DATA_CONTRACTS.md · CONVENTIONS.md  (+ more on demand)", { x: 4.1, y: 2.52, w: 5.1, h: 0.5, fontFace: BFONT, fontSize: 11, color: C.muted, margin: 0, valign: "top" });
  // contract band
  s.addShape("roundRect", { x: 3.4, y: 3.35, w: 6.5, h: 0.5, rectRadius: 0.1, fill: { color: "201A0A" }, line: { color: C.gold, width: 1, dashType: "dash" } });
  s.addText("the only coupling - owned, enforced contracts (DB table · queue · API · file/schema)", { x: 3.4, y: 3.35, w: 6.5, h: 0.5, fontFace: BFONT, fontSize: 11.5, color: C.gold, align: "center", valign: "middle", margin: 0 });
  // siblings
  const sibs = [
    ["producer", C.blue, "writes the data others consume; owns its side of a contract"],
    ["consumer", C.green, "the reader / user surface; often owns the shared schema"],
    ["engine", C.teal, "heavy compute invoked across a queue; otherwise standalone"],
  ];
  const sw = 3.9, sgp = 0.28, sgx = 0.65, sgy = 4.15, sh = 1.75;
  sibs.forEach(([t, c, d], i) => {
    const x = sgx + i * (sw + sgp);
    panel(s, x, sgy, sw, sh, c);
    s.addText(t, { x: x + 0.2, y: sgy + 0.16, w: sw - 0.36, h: 0.36, fontFace: HFONT, fontSize: 13, bold: true, color: c, margin: 0 });
    s.addText(d, { x: x + 0.22, y: sgy + 0.62, w: sw - 0.42, h: sh - 0.75, fontFace: BFONT, fontSize: 12, color: C.body, margin: 0, valign: "top" });
  });
  s.addText("Every sibling has a canonical AGENTS.md: where am I, what I own, what I do NOT own (-> which sibling), verification, artifacts, and a link to the hub. Simple repos skip the hub.", { x: 0.65, y: 6.2, w: 12, h: 0.6, fontFace: HFONT, fontSize: 10.5, color: C.muted, align: "center", margin: 0, valign: "top" });
  footer(s);
}

/* ════════════════ 5 — THREE SHAPES ════════════════ */
{
  const s = newSlide();
  header(s, "04", "FIT THE PROJECT", "Three project shapes");
  const shapes = [
    ["Simple repo", C.green, "One meaningful component and lifecycle. Root AGENTS.md; scoped guide only where commands, data or risk differ. No hub.", "AGENTS.md\nproduct files\nscoped/AGENTS.md (optional)"],
    ["Single-repo", C.teal, "Several components share one remote and branch model. Root router + _meta hub + component guides.", "AGENTS.md\n_meta/\ncomponent-1/\ncomponent-2/"],
    ["Multi-repo", C.blue, "Components genuinely ship on independent clocks. A docs-only sibling hub connects their guides.", "<project>_meta/\nrepo-1/\nrepo-2/\nrepo-3/"],
  ];
  shapes.forEach(([t, c, d, tree], i) => {
    const x = 0.65 + i * 4.08;
    panel(s, x, 1.7, 3.86, 4.95, c);
    panelTitle(s, x, 1.7, 3.86, t, c);
    s.addText(d, { x: x + 0.25, y: 2.25, w: 3.38, h: 1.35, fontFace: BFONT, fontSize: 12.2, color: C.body, margin: 0, valign: "top" });
    s.addText(tree, { x: x + 0.25, y: 3.85, w: 3.38, h: 1.7, fontFace: HFONT, fontSize: 12, color: C.code, margin: 0, valign: "top" });
  });
  s.addText("Lifecycle test: if parts must always change and ship together, keep them together. Prefer the smallest truthful shape.", { x: 0.65, y: 6.72, w: 12, h: 0.22, fontFace: BFONT, fontSize: 10.5, italic: true, color: C.muted, align: "center", margin: 0 });
  footer(s);
}

/* ════════════════ 6 — PROGRESSIVE DISCLOSURE ════════════════ */
{
  const s = newSlide();
  header(s, "05", "PAY FOR WHAT YOU USE", "Progressive disclosure");
  panel(s, 0.65, 1.7, 6.0, 4.95, C.green);
  panelTitle(s, 0.65, 1.7, 6.0, "AGENTS.md is the one-hop context", C.green);
  bullets(s, [
    "All an agent needs for ~90% of tasks: map + contracts-in-one-breath + routing + conventions + guardrails.",
    "The docs/* are detail, read on demand - they never re-summarise the system.",
    "Say each fact once, in the right file, and point to it. No 4x restatement.",
    "Charts are optional, human-facing - never an agent's read-path.",
  ], 0.95, 2.3, 5.55, 4.1, 12.5);
  panel(s, 6.85, 1.7, 5.8, 4.95, C.purple, C.panelHi);
  panelTitle(s, 6.85, 1.7, 5.8, "Lite -> full: doc count scales", C.purple);
  bullets(s, [
    "Lite hub (<=3 parts / <=2 contracts): AGENTS, README, DATA_CONTRACTS, CONVENTIONS.",
    "Split CONSTELLATION / TOPOLOGY / ROUTING / GLOSSARY out only when they outgrow the inline summary.",
    "Measured ~64% lighter read-path vs a 10-file hub at small scale.",
    "When unsure, go lite - splitting a doc out later is cheap.",
  ], 7.15, 2.3, 5.35, 4.1, 12.5);
  footer(s);
}

/* ════════════════ 7 — GUARDRAILS & TOOLING ════════════════ */
{
  const s = newSlide();
  header(s, "06", "SAFE BY DEFAULT", "Guardrails-first · polyglot tooling");
  panel(s, 0.65, 1.7, 6.0, 4.95, C.red);
  panelTitle(s, 0.65, 1.7, 6.0, "Gate the outward-facing", C.red);
  bullets(s, [
    "Publish, deploy, file, email, delete, migrate, DNS, regulated data -> explicit approval as defined by the project.",
    "For sensitive domains the 3-5 hard rules sit at the top of the canonical root/hub AGENTS.md - the first thing read.",
    "Concrete + testable: \"every figure traces to a source - flag gaps, never guess\"; \"compute, don't advise\".",
  ], 0.95, 2.3, 5.55, 4.1, 12.5);
  panel(s, 6.85, 1.7, 5.8, 4.95, C.gold, C.panelHi);
  panelTitle(s, 6.85, 1.7, 5.8, "Empower the build", C.gold);
  bullets(s, [
    "Create tools in any language - R, Python, Bash, Docker, SQL - no permission needed to build.",
    "Use the compute the job needs: install packages, build/run containers, background jobs, schedulers, a GPU.",
    "Reproducible: pin deps / a Dockerfile so the next agent can rebuild it.",
    "Recorded: new runtimes/containers go in TOPOLOGY (living-docs rule).",
  ], 7.15, 2.3, 5.35, 4.1, 12.5);
  footer(s);
}

/* ════════════════ 8 — THE WORKFLOW ════════════════ */
{
  const s = newSlide();
  header(s, "07", "NEW OR EXISTING", "Discover, confirm, apply, verify");
  const steps = [
    ["01 · DISCOVER", "existing: inspect instructions, git, manifests, CI and ignores; new: interview", C.purple],
    ["02 · CONFIRM", "play back shape, ownership, contracts, guardrails and exact files", C.blue],
    ["03 · APPLY", "merge existing guidance or generate the smallest AGENTS.md-first layer", C.green],
    ["04 · VERIFY", "links, commands, artifacts, contracts and checks; keep docs true", C.teal],
  ];
  const n = steps.length, gx = 0.9, gw = 11.55, gp = 0.55;
  const sw = (gw - (n - 1) * gp) / n, gy = 2.4, sh = 2.4;
  steps.forEach(([t, d, c], i) => {
    const x = gx + i * (sw + gp);
    panel(s, x, gy, sw, sh, c);
    s.addText(t, { x: x + 0.16, y: gy + 0.2, w: sw - 0.3, h: 0.6, fontFace: HFONT, fontSize: 12.5, bold: true, color: c, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.18, y: gy + 0.9, w: sw - 0.34, h: sh - 1.05, fontFace: BFONT, fontSize: 12, color: C.body, margin: 0, valign: "top" });
    if (i < n - 1) s.addText(">", { x: x + sw + 0.06, y: gy + 0.9, w: 0.42, h: 0.5, fontFace: HFONT, fontSize: 22, color: C.faint, align: "center", margin: 0 });
  });
  s.addText("Existing adoption is documentation-first: no code moves, repo splits, remotes, deploys, commits or pushes by assumption.", { x: 0.65, y: 5.5, w: 12, h: 0.5, fontFace: BFONT, fontSize: 13, color: C.muted, align: "center", margin: 0, valign: "top" });
  footer(s);
}

/* ════════════════ 9 — CLOSING ════════════════ */
{
  const s = newSlide();
  s.addShape("rect", { x: 0, y: H - 0.16, w: W, h: 0.16, fill: { color: C.purple } });
  s.addText("✦ constellation-kit", { x: 0.5, y: 2.55, w: W - 1, h: 0.7, fontFace: HFONT, fontSize: 34, bold: true, color: C.ink, align: "center", margin: 0 });
  s.addText("However complex the system gets, the right context is one hop away.", { x: 0.5, y: 3.45, w: W - 1, h: 0.4, fontFace: BFONT, fontSize: 16, color: C.body, align: "center", margin: 0 });
  s.addText("Use apply-constellation  ·  start new or retrofit existing  ·  choose the smallest truthful shape", { x: 0.5, y: 4.0, w: W - 1, h: 0.4, fontFace: HFONT, fontSize: 13, color: C.muted, align: "center", margin: 0 });
  s.addText(UPDATED, { x: 0.5, y: 4.7, w: W - 1, h: 0.35, fontFace: HFONT, fontSize: 12, color: C.faint, align: "center", margin: 0 });
}

P.writeFile({ fileName: path.join(__dirname, "Constellation_Kit_Overview.pptx") })
  .then((fn) => console.log("[build_deck] wrote", fn, "·", pageNum, "slides"))
  .catch((e) => { console.error("[build_deck] FAILED:", e); process.exit(1); });
