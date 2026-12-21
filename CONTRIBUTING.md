# Contributing: sell your templates and symbols on Quantangle

[Deutsch](docs/de/CONTRIBUTING.md) · [Português (Brasil)](docs/pt-BR/CONTRIBUTING.md)

Two ways in, one set of gates:

- **Pull request here**: a template in `packs/<domain>/<slug>.json`, or a symbol set in `contrib/<login>/<slug>/` (see `contrib/README.md`).
- **In the app**: Creator dashboard at https://quantangle.ai/creators/dashboard (pick one of your diagrams, describe it, submit).

## 1. Sign the Contributor Agreement once

Read the [Quantangle Contributor Agreement](https://quantangle.ai/creators/agreement). You keep your copyright, moral rights, credit and revenue share; Quantangle gets
an exclusive licence to sell the work **on Quantangle only**. Sign by linking your GitHub login in the Creator dashboard, or by
commenting on your PR: `I have read the Quantangle Contributor Agreement and I accept it.`

## 2. Add a template in 5 minutes

You need Node 20+.

1. Fork and clone, then scaffold: `npm run new -- <domain> <slug>`.
2. Edit `packs/<domain>/<slug>.json` (format below).
3. Check: `npm run validate -- --strict` (CI runs the same validator).
4. Open a PR using the template.

```json
{
  "slug": "iot-sensor-board-power-tree",
  "title": "IoT sensor board power tree",
  "description": "80-600 chars: what it shows, who it is for.",
  "domain": "pcb-hardware",
  "domainName": "PCB & hardware design",
  "level": "standard",
  "tags": ["pcb", "iot", "power-tree"],
  "tiers": [{ "name": "Power input", "components": ["usb|USB-C connector|rect|5 V charge input"] }],
  "flows": ["usb>chg|stream|5 V in"],
  "notes": ["One or two teaching notes."]
}
```

- **Components** are `id|Label|shape|caption`. `id` is lowercase letters/digits (max 16). Shapes: `rect diamond ellipse cylinder cloud actor service queue db parallelogram document cache gateway lb mobile browser function storage cdn container cluster wf_trigger wf_action wf_condition wf_loop wf_wait`.
- **Flows** are `from>to|protocol|label`. Protocols: `http grpc event sql stream mcp file`.
- Use `{{key}}` in titles, labels and descriptions to reference a parameter; every declared parameter must be used and every option must still read well.
- 3-8 tiers, 14-40 components, every component connected, at least `components - 2` flows.

## 3. The gates (same for PRs and in-app)

1. **Certify**: schema, labels, connections, readability.
2. **Layout gate**: no overlaps, nothing floating, no bare grid; plans need real walls and dimensions.
3. **Licence and provenance**: your own work, or an allowlisted upstream licence with source, author and attribution.
4. **Blind arena judges**: independent judges score detail, design, research, novelty and usefulness without seeing who made it.
   The grade and the five axes are shown publicly on the item.
5. **Quantangle Reviewer**: a strict final review against the published rules.

Every step is on your submission's status timeline.

## 4. Community -> Featured -> Pro

- **Community**: listed free. Only people who used it can rate and review it; you cannot review your own work.
- **Featured**: strong grade, good verified reviews and real use.
- **Pro library**: the best items join the paid library and earn from the usage pool.

## 5. Money

- Sales: 80% to you, 5% to the original author of a remix, 15% to Quantangle (85/15 without a remix). Quantangle pays the card fee.
- Pro library pool: 20% of each paying subscriber's fee follows the Pro items they actually use, split the same way.
- Contest prizes as announced.
- Earnings are held 14 days for refunds, then paid through Stripe Connect. Your dashboard shows pending, available and paid
  amounts, the full history and a CSV export.

## Licence of this repository

From 2026-12-18 new material is under the Quantangle Source-Available Contributor License (LICENSE): all rights reserved,
viewing only to contribute, no use outside quantangle.ai. Content committed before that date keeps its MIT licence (NOTICE).
Contributions are accepted under the [Quantangle Contributor Agreement](https://quantangle.ai/creators/agreement).

## Other ways to help

Look for [`good first issue`](https://github.com/Quant-angle-ai/templates/labels/good%20first%20issue): new domains, translations of these docs, accessibility, small tooling improvements.

## Quality bar

Real, specific and technically correct beats generic. No placeholder text, no copied proprietary diagrams, no vendor logos.
