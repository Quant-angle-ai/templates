# Contributing: add a template in 5 minutes

[Deutsch](docs/de/CONTRIBUTING.md)

You need Node 20+ and a GitHub account. No other tooling.

1. **Fork and clone** this repo, then scaffold: `npm run new -- <domain> <slug>` (domain = folder such as `healthcare-hipaa`, slug = file name such as `prior-authorization-flow`).
2. **Edit** `packs/<domain>/<slug>.json` (format below).
3. **Check**: `npm run validate` prints warnings when a description mentions fewer than two component labels. Use `npm run validate -- --strict` to treat those warnings as errors. This is exactly what CI runs without `--strict`.
4. **Open a PR** using the template. CI validates your file; a maintainer reviews accuracy.

## File format

```json
{
  "slug": "iot-sensor-board-power-tree",      // = file name, lowercase-dashes
  "title": "IoT sensor board power tree",     // unique across the repo
  "description": "80-600 chars: what it shows, who it is for.",
  "domain": "pcb-hardware",                   // = folder name
  "domainName": "PCB & hardware design",
  "level": "standard",                        // standard (14-26 components) | advanced (27-40) | starter | enterprise
  "tags": ["pcb", "iot", "power-tree"],       // 3-10, lowercase-dashes
  "style": "blueprint",                       // optional: blueprint | paper | midnight | mono
  "params": [                                 // optional, makes the template reusable
    { "key": "rail", "label": "Main rail", "default": "3.3 V", "options": ["1.8 V", "3.3 V", "5 V"] }
  ],
  "tiers": [
    { "name": "Power input", "components": ["usb|USB-C connector|rect|5 V charge input", "..."] }
  ],
  "flows": ["usb>chg|stream|5 V in", "..."],
  "notes": ["One or two teaching notes."]
}
```

- **Components** are `id|Label|shape|caption`. `id` is lowercase letters/digits (max 16). Shapes: `rect diamond ellipse cylinder cloud actor service queue db parallelogram document cache gateway lb mobile browser function storage cdn container cluster wf_trigger wf_action wf_condition wf_loop wf_wait`.
- **Flows** are `from>to|protocol|label`. Protocols: `http grpc event sql stream mcp file`.
- Use `{{key}}` in titles, labels and descriptions to reference a parameter; every declared parameter must be used and every option must still read well.
- 3-8 tiers, 14-40 components, every component connected, at least `components - 2` flows.

## Quality bar

Real, specific and technically correct beats generic. No placeholder text, no copied proprietary diagrams, no logos. Keep labels short (they have to fit inside the shape). Your work is licensed MIT with the rest of the repo.

## What happens after merge

Maintainers sync accepted templates into Quantangle, where they get their own SEO page and show up in the marketplace under the domain filter. Contributors earn the standard value-tiered creator share on paid usage through the existing creator flow at [quantangle.ai/creators](https://quantangle.ai/creators); nothing in this repo creates new payment terms.

## Other ways to help

Look for [`good first issue`](https://github.com/Quant-angle-ai/templates/labels/good%20first%20issue): new domains, translations of these docs, accessibility, small tooling improvements.
