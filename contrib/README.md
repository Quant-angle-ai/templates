# contrib/: symbol sets and templates from the community

Templates keep using `packs/<domain>/<slug>.json` (see CONTRIBUTING.md). Symbol sets go here:

```
contrib/<your-github-login>/<slug>/
  symbols.json      # the set (format below)
  PROVENANCE.md     # only when any symbol is not your own original drawing
```

`symbols.json`:

```json
{
  "slug": "process-valves-iso10628",           // = folder name, lowercase-dashes
  "title": "Process valves (ISO 10628 style)",
  "description": "40-600 chars: what the set covers and the standard it follows.",
  "domain": "process-pid",
  "tags": ["pid", "valves", "process"],
  "origin": { "kind": "original" },             // or { "kind": "third_party", "license": "CC0-1.0", "ref": "https://...", "author": "..." }
  "icons": [
    { "name": "Gate valve", "viewBox": "0 0 48 48", "paths": ["M8 12 L40 36 M8 36 L40 12"], "ports": [[0, 24], [48, 24]] }
  ]
}
```

Rules (checked automatically, then by the reviewer):

- Path data only: no `<script>`, no event handlers, no embedded raster images, no external references.
- Draw to the published standard, in your own geometry. Using a library (KiCad, vendor stencils) as a visual reference is fine;
  copying its files is not.
- Allowed upstream licences: MIT, Apache-2.0, BSD-2/3-Clause, 0BSD, ISC, CC0-1.0, Unlicense, public domain, CC-BY-4.0
  (attribution kept). Anything else is refused.
- Every exported file carries "© Quantangle, contributed by <you>" in its metadata. Imported permissive symbols keep their
  upstream licence and notice in addition.
