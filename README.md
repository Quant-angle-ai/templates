# Quantangle templates

[Deutsch](docs/de/README.md) · [Português (Brasil)](docs/pt-BR/README.md)

[![Validate templates](https://github.com/Quant-angle-ai/templates/actions/workflows/validate.yml/badge.svg)](https://github.com/Quant-angle-ai/templates/actions/workflows/validate.yml)
[![License: Quantangle Source-Available](https://img.shields.io/badge/license-source--available-blue.svg)](LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Good first issues](https://img.shields.io/github/issues/Quant-angle-ai/templates/good%20first%20issue?label=good%20first%20issues&color=7057ff)](https://github.com/Quant-angle-ai/templates/labels/good%20first%20issue)
[![Discussions](https://img.shields.io/badge/discussions-join-blue)](https://github.com/Quant-angle-ai/templates/discussions)

Open, reusable diagram templates for [Quantangle](https://quantangle.ai). Each template is one small JSON file: tiers of components plus the flows between them. Open one in Quantangle and it becomes an animated, editable diagram.

<!-- stats:start -->**142 templates across 36 domains**, all CI-validated.<!-- stats:end -->

<p align="center"><img src="docs/media/demo.gif" alt="An example Quantangle template with animated flows: a cloud reference architecture whose connections pulse as data moves between components" width="540"></p>
<p align="center"><sub>An example template opened in <a href="https://quantangle.ai/templates">Quantangle</a>, captured from the live site. Every JSON file in this repo opens the same way.</sub></p>

If this repo is useful to you, a ⭐ on GitHub helps other people find it. Thank you!

**Add a template in 5 minutes:** see [CONTRIBUTING.md](CONTRIBUTING.md).

```bash
npm run new -- my-domain my-template-slug   # scaffold
npm run validate                             # the same check CI runs (Node 20+, no dependencies)
npm run validate -- --strict                 # also fail when descriptions omit component labels
npm run test:fixtures                        # check description warnings and --strict behavior
