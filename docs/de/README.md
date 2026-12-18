# Quantangle-Vorlagen

[English](../../README.md)

[![Vorlagen prüfen](https://github.com/Quant-angle-ai/templates/actions/workflows/validate.yml/badge.svg)](https://github.com/Quant-angle-ai/templates/actions/workflows/validate.yml)
[![Lizenz: Quantangle Source-Available](https://img.shields.io/badge/license-source--available-blue.svg)](../../LICENSE)
[![Pull Requests willkommen](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Aufgaben für den Einstieg](https://img.shields.io/github/issues/Quant-angle-ai/templates/good%20first%20issue?label=good%20first%20issues&color=7057ff)](https://github.com/Quant-angle-ai/templates/labels/good%20first%20issue)
[![Diskussionen](https://img.shields.io/badge/discussions-join-blue)](https://github.com/Quant-angle-ai/templates/discussions)

Offene, wiederverwendbare Diagrammvorlagen für [Quantangle](https://quantangle.ai). Jede Vorlage ist eine kleine JSON-Datei mit mehreren Ebenen von Komponenten und den Verbindungen dazwischen. In Quantangle wird daraus ein animiertes, bearbeitbares Diagramm. Auf dem [Quantangle-Marktplatz](https://quantangle.ai/templates) kannst du dir Beispiele ansehen.

Wenn dir dieses Repository hilft, freuen wir uns über einen Stern auf GitHub.

**In fünf Minuten eine Vorlage hinzufügen:** Lies den [Leitfaden für Beiträge](CONTRIBUTING.md).

```bash
npm run new -- my-domain my-template-slug   # scaffold
npm run validate                             # the same check CI runs (Node 20+, no dependencies)
npm run validate -- --strict                 # also fail when descriptions omit component labels
npm run test:fixtures                        # check description warnings and --strict behavior
```

Der erste Befehl erstellt eine Vorlage als Ausgangspunkt. Die Validierung setzt Node.js 20 oder neuer voraus und benötigt keine zusätzlichen Abhängigkeiten. Mit `--strict` führen fehlende Komponentenbezeichnungen in der Beschreibung zum Abbruch; `test:fixtures` prüft die Warnungen und das Verhalten dieser Option.

Angenommene Vorlagen erscheinen unter deinem Namen auf dem [Marktplatz](https://quantangle.ai/templates). Wenn deine Vorlage verkauft oder installiert wird, gilt die bestehende, nach Wertstufen gestaffelte Vergütung für Creator. Dieses Repository legt keine eigenen Auszahlungsbedingungen fest. Mehr dazu steht unter [Vergütung für Creator](https://quantangle.ai/creators).

## Themenbereiche

Die [aktuelle Übersicht in der englischen README](../../README.md#domains) listet alle Ordner und die Anzahl der Vorlagen je Themenbereich. Jede Vorlage in dieser Übersicht wird in der CI geprüft.

## Mitwirkende

Die [Liste der Mitwirkenden auf GitHub](https://github.com/Quant-angle-ai/templates/graphs/contributors) wird aus den Commits erstellt. Sobald deine Vorlage übernommen wurde, erscheinst du dort automatisch.

## Community

Fragen und Ideen sind in den [Diskussionen](https://github.com/Quant-angle-ai/templates/discussions) willkommen. Bitte beachte den [Verhaltenskodex](../../CODE_OF_CONDUCT.md).
