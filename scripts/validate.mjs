#!/usr/bin/env node
// Dependency-free validator for template packs. Usage: node scripts/validate.mjs [packsDir=packs] [--changed file1 file2 ...] [--strict]
// Used by the app (npm run packs:validate), by tests/packs.test.ts and by the public Quant-angle-ai/templates CI.
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import path from "node:path";

export const SHAPES = new Set(["rect", "diamond", "ellipse", "cylinder", "cloud", "actor", "service", "queue", "db", "parallelogram", "document", "cache", "gateway", "lb", "mobile", "browser", "function", "storage", "cdn", "container", "cluster", "wf_trigger", "wf_action", "wf_condition", "wf_loop", "wf_wait"]);
export const PROTOCOLS = new Set(["http", "grpc", "event", "sql", "stream", "mcp", "file"]);
export const LEVELS = new Set(["starter", "standard", "advanced", "enterprise"]);
export const STYLES = new Set(["default", "blueprint", "paper", "midnight", "mono"]);
const BAD_TEXT = /lorem|ipsum|\btodo\b|\bfixme\b|placeholder|example\.com|\bfoo\b|\bbar\b|node \d|tbd|replace[- ]me|replace this|Component [A-Z][0-9]/i;
const SLUG = /^[a-z0-9][a-z0-9-]{2,60}$/;
const DOMAIN = /^[a-z0-9-]{2,30}$/;

export function validatePack(p, file = "") {
  const errs = [];
  const e = (m) => errs.push(`${file}: ${m}`);
  const str = (v, min, max, name) => { if (typeof v !== "string" || v.trim().length < min || v.length > max) e(`${name} must be a string of ${min}-${max} chars`); };
  if (typeof p !== "object" || !p) return [`${file}: not an object`];
  if (!SLUG.test(p.slug ?? "")) e("slug must be lowercase a-z, 0-9, dashes (3-61 chars)");
  if (file && path.basename(file, ".json") !== p.slug) e(`file name must equal slug (${p.slug}.json)`);
  str(p.title, 8, 100, "title"); str(p.description, 80, 600, "description (80-600 chars, say what it shows and who it is for)");
  if (!DOMAIN.test(p.domain ?? "")) e("domain must be lowercase a-z, 0-9, dashes");
  if (file && path.basename(path.dirname(file)) !== p.domain) e(`file must live in <packs dir>/${p.domain}/`);
  str(p.domainName, 3, 50, "domainName");
  if (p.level !== undefined && !LEVELS.has(p.level)) e(`level must be one of ${[...LEVELS]}`);
  if (p.style !== undefined && !STYLES.has(p.style)) e(`style must be one of ${[...STYLES]}`);
  if (!Array.isArray(p.tags) || p.tags.length < 3 || p.tags.length > 10 || p.tags.some((t) => !/^[a-z0-9-]{2,30}$/.test(t))) e("tags: 3-10 lowercase-dash tags");
  const params = Array.isArray(p.params) ? p.params : [];
  const keys = new Set();
  for (const x of params) {
    if (!/^[a-z][a-zA-Z0-9]{1,20}$/.test(x?.key ?? "")) e(`param key invalid: ${x?.key}`);
    keys.add(x?.key);
    if (typeof x?.label !== "string" || typeof x?.default !== "string" || !x.default) e(`param ${x?.key}: label and default required`);
    if (x?.options && (!Array.isArray(x.options) || x.options.length < 2 || x.options.length > 8 || !x.options.every((o) => typeof o === "string" && o.length < 40))) e(`param ${x.key}: options must be 2-8 short strings`);
  }
  if (!Array.isArray(p.tiers) || p.tiers.length < 3 || p.tiers.length > 8) { e("tiers: 3-8 tiers"); return errs; }
  const ids = new Set(); let n = 0;
  for (const t of p.tiers) {
    str(t?.name, 3, 60, "tier name");
    if (!Array.isArray(t?.components) || t.components.length < 2) { e(`tier "${t?.name}" needs >= 2 components`); continue; }
    for (const c of t.components) {
      const [id, label, shape, sub] = String(c).split("|");
      if (!/^[a-z][a-z0-9]{0,15}$/.test(id ?? "")) { e(`component id "${id}" must be lowercase letters/digits, <=16 chars`); continue; }
      if (ids.has(id)) e(`duplicate component id ${id}`);
      ids.add(id); n++;
      if (!label || label.length > 42) e(`component ${id}: label required, <= 42 chars`);
      if (!SHAPES.has(shape)) e(`component ${id}: unknown shape "${shape}" (allowed: ${[...SHAPES].join(", ")})`);
      if (sub !== undefined && sub.length > 40) e(`component ${id}: caption <= 40 chars`);
    }
  }
  if (n < 14 || n > 40) e(`${n} components: use 14-40`);
  if (!Array.isArray(p.flows) || p.flows.length < n - 2) { e(`flows: at least ${n - 2} connections for ${n} components`); return errs; }
  const used = new Set(); const seen = new Set();
  for (const f of p.flows) {
    const [pair, proto, label] = String(f).split("|");
    const [a, b] = (pair ?? "").split(">");
    if (!ids.has(a) || !ids.has(b)) { e(`flow "${f}" references an unknown component id`); continue; }
    if (a === b) e(`flow "${f}" connects a component to itself`);
    if (!PROTOCOLS.has(proto)) e(`flow "${f}": protocol must be one of ${[...PROTOCOLS]}`);
    if (!label || label.length > 40) e(`flow "${f}": short label required`);
    if (seen.has(pair)) e(`duplicate flow ${pair}`);
    seen.add(pair); used.add(a); used.add(b);
  }
  for (const id of ids) if (!used.has(id)) e(`component ${id} has no connections`);
  if (!Array.isArray(p.notes) || p.notes.length < 1 || p.notes.length > 4) e("notes: 1-4 short teaching notes");
  const placeholders = [...JSON.stringify(p).matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]);
  for (const k of placeholders) if (!keys.has(k)) e(`{{${k}}} used but not declared in params`);
  for (const x of params) if (!placeholders.includes(x.key)) e(`param ${x.key} is declared but never used`);
  if (BAD_TEXT.test(JSON.stringify({ ...p, slug: "" }))) e("contains placeholder-looking text (lorem, TODO, example.com, foo/bar, ...)");
  return errs;
}

function descriptionWarnings(p, file) {
  if (typeof p.description !== "string") return [];
  const labels = new Set();
  for (const tier of Array.isArray(p.tiers) ? p.tiers : []) {
    for (const component of Array.isArray(tier?.components) ? tier.components : []) {
      const label = String(component).split("|")[1]?.trim();
      if (label) labels.add(label);
    }
  }

  const description = p.description;
  const matchesLabel = (label) => {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
    return new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}($|[^\\p{L}\\p{N}])`, "iu").test(description);
  };
  const matchedCount = [...labels].filter(matchesLabel).length;
  return matchedCount >= 2 ? [] : [`${file}: description should mention at least two component labels (found ${matchedCount})`];
}

export function loadPacks(dir) {
  const out = [];
  for (const d of readdirSync(dir).sort()) {
    const dp = path.join(dir, d);
    if (!statSync(dp).isDirectory()) continue;
    for (const f of readdirSync(dp).sort()) if (f.endsWith(".json")) out.push(path.join(dp, f));
  }
  return out;
}

export function validateAll(dir, onlyFiles) {
  const errs = []; const warnings = []; const slugs = new Map(); const titles = new Map();
  const files = onlyFiles?.length ? onlyFiles : loadPacks(dir);
  for (const file of loadPacks(dir)) {
    let p;
    try { p = JSON.parse(readFileSync(file, "utf8")); } catch (x) { if (!onlyFiles?.length || onlyFiles.includes(file)) errs.push(`${file}: invalid JSON (${x.message})`); continue; }
    const rel = path.relative(dir, file);
    if (slugs.has(p.slug)) errs.push(`${rel}: slug ${p.slug} also used by ${slugs.get(p.slug)}`); else slugs.set(p.slug, rel);
    const tk = String(p.title).toLowerCase();
    if (titles.has(tk)) errs.push(`${rel}: title duplicates ${titles.get(tk)}`); else titles.set(tk, rel);
    if (!onlyFiles?.length || onlyFiles.some((f) => path.resolve(f) === path.resolve(file))) {
      errs.push(...validatePack(p, file).map((m) => m.replace(file, rel)));
      warnings.push(...descriptionWarnings(p, rel));
    }
  }
  return { errs, warnings, count: files.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const args = process.argv.slice(2);
  const ci = args.indexOf("--changed");
  const changed = ci >= 0 ? args.slice(ci + 1).filter((f) => f.endsWith(".json")).map((f) => path.resolve(f)) : [];
  const dir = path.resolve(args.find((a, i) => !a.startsWith("--") && (ci < 0 || i < ci)) ?? "templates-pack");
  const strict = args.includes("--strict");
  if (!existsSync(dir)) { console.error(`no such dir ${dir}`); process.exit(2); }
  const { errs, warnings, count } = validateAll(dir, changed);
  const messages = [
    ...errs.map((message) => `ERROR: ${message}`),
    ...warnings.map((message) => `${strict ? "ERROR" : "WARNING"}: ${message}`),
  ];
  if (messages.length) console.error(messages.join("\n"));
  if (errs.length || (strict && warnings.length)) {
    const problemCount = errs.length + (strict ? warnings.length : 0);
    console.error(`\n${problemCount} problem(s)`);
    process.exit(1);
  }
  console.log(`OK: ${count} template pack file(s) valid`);
}
