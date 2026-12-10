// Scaffold a new template: npm run new -- <domain> <slug>   e.g. npm run new -- legal-process nda-review-flow
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
const [domain, slug] = process.argv.slice(2);
if (!domain || !slug) { console.error("usage: npm run new -- <domain> <slug>"); process.exit(2); }
mkdirSync(`packs/${domain}`, { recursive: true });
const file = `packs/${domain}/${slug}.json`;
if (existsSync(file)) { console.error(`${file} exists`); process.exit(1); }
const comp = (id, label, shape, sub) => `${id}|${label}|${shape}|${sub}`;
const t = {
  slug, title: "Describe the system (at least 8 characters)", description: "Say what this diagram shows, who it is for, and what a reader can reuse it for (80 to 600 characters). Replace this text with your own description before opening a PR.",
  domain, domainName: "Display name of the domain", level: "standard", tags: ["replace-me-1", "replace-me-2", "replace-me-3"],
  tiers: [
    { name: "First tier", components: [comp("a1", "Component A1", "service", "caption"), comp("a2", "Component A2", "db", "caption"), comp("a3", "Component A3", "queue", "caption"), comp("a4", "Component A4", "function", "caption")] },
    { name: "Second tier", components: [comp("b1", "Component B1", "service", "caption"), comp("b2", "Component B2", "cache", "caption"), comp("b3", "Component B3", "gateway", "caption"), comp("b4", "Component B4", "storage", "caption")] },
    { name: "Third tier", components: [comp("c1", "Component C1", "service", "caption"), comp("c2", "Component C2", "document", "caption"), comp("c3", "Component C3", "cloud", "caption"), comp("c4", "Component C4", "actor", "caption"), comp("c5", "Component C5", "rect", "caption"), comp("c6", "Component C6", "container", "caption")] },
  ],
  flows: ["a1>a2|sql|reads", "a1>a3|event|publishes", "a3>a4|event|triggers", "a4>b1|grpc|calls", "b1>b2|stream|caches", "b3>b1|http|routes", "b1>b4|file|stores", "b4>c2|file|exports", "c1>c3|http|syncs", "c4>c1|http|uses", "c1>c5|event|notifies", "c5>c6|stream|feeds"],
  notes: ["One teaching note: the single most important thing this design gets right."],
};
writeFileSync(file, JSON.stringify(t, null, 2) + "\n");
console.log(`created ${file}: edit it, then run npm run validate`);
