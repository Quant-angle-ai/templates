# Quantangle templates

[Deutsch](docs/de/README.md)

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
```

Accepted templates are listed on the [Quantangle marketplace](https://quantangle.ai/templates) with your name on them, and you earn the existing value-tiered creator share when they are sold or installed (see [creator earnings](https://quantangle.ai/creators)). This repo does not define any payout terms of its own.

## Domains

| Folder | Domain | Templates |
|---|---|---|
| `appsec-models` | Security threat models | 8 |
| `aws-architectures` | AWS reference architectures | 5 |
| `azure-architectures` | Azure reference architectures | 2 |
| `bio-pathways` | Biology & life-science pathways | 5 |
| `bpmn-processes` | BPMN business processes | 6 |
| `cloud-reference` | Cloud reference architectures | 3 |
| `data-pipelines` | Data pipelines | 6 |
| `devops-cicd` | DevOps & CI/CD | 1 |
| `ecommerce-systems` | E-commerce systems | 3 |
| `event-streaming` | Event streaming | 1 |
| `fhir-healthcare` | Healthcare HL7 & FHIR flows | 4 |
| `fintech-flows` | Fintech payment flows | 3 |
| `gcp-architectures` | Google Cloud reference architectures | 2 |
| `healthcare-hipaa` | Healthcare & HIPAA workflows | 5 |
| `identity-iam` | Identity & access | 1 |
| `incident-runbooks` | Incident runbooks | 6 |
| `kubernetes-platform` | Kubernetes & platform engineering | 6 |
| `legal-process` | Legal processes | 5 |
| `llm-rag-agents` | LLM, RAG & agent architectures | 5 |
| `ml-data-pipelines` | Data & ML pipelines | 2 |
| `mlops-platform` | MLOps platform | 4 |
| `network-topologies` | Network topologies | 4 |
| `neuroscience` | Neuroscience | 13 |
| `observability` | Observability | 1 |
| `org-okr` | Org charts & OKRs | 3 |
| `org-raci` | Org charts & RACI | 4 |
| `payments-rails` | Payments & fintech rails | 3 |
| `pcb-hardware` | PCB & hardware design | 4 |
| `physics-science` | Physics & science | 5 |
| `product-roadmap` | Product roadmaps | 3 |
| `retail-omnichannel` | Retail & omnichannel | 1 |
| `roadmaps-okrs` | Product roadmaps & OKRs | 5 |
| `stride-threat-models` | STRIDE threat models | 3 |
| `supply-chain` | Supply chain & logistics | 6 |
| `system-design-interview` | System design interview kit | 1 |
| `ux-journeys` | UX journeys | 3 |

## Contributors

<a href="https://github.com/Quant-angle-ai/templates/graphs/contributors"><img src="https://contrib.rocks/image?repo=Quant-angle-ai/templates" alt="Contributors" /></a>

The wall above is generated from real commits. Merged a template? You are on it automatically.

<!-- wall:start -->Thank you: [@A3GlS](https://github.com/A3GlS), [@rishav-raj-genx](https://github.com/rishav-raj-genx).<!-- wall:end -->

## Community

Questions and ideas go to [Discussions](https://github.com/Quant-angle-ai/templates/discussions). Be kind: see the [Code of Conduct](CODE_OF_CONDUCT.md).
