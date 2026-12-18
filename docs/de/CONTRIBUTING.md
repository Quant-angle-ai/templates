# Mitwirken: In fünf Minuten eine Vorlage hinzufügen

[English](../../CONTRIBUTING.md) · [Deutsche README](README.md)

Du brauchst Node.js 20 oder neuer und ein GitHub-Konto. Weitere Werkzeuge sind nicht nötig.

1. **Forke und klone** das Repository. Erstelle dann das Grundgerüst mit `npm run new -- <domain> <slug>`. `<domain>` ist der Ordner, zum Beispiel `healthcare-hipaa`. `<slug>` ist der Dateiname ohne Erweiterung, zum Beispiel `prior-authorization-flow`.
2. **Bearbeite** `packs/<domain>/<slug>.json` (siehe Dateiformat unten).
3. **Prüfe deine Vorlage:** `npm run validate` gibt eine Warnung aus, wenn die Beschreibung weniger als zwei Komponentenbezeichnungen enthält. Mit `npm run validate -- --strict` werden diese Warnungen als Fehler behandelt. Die CI verwendet denselben Befehl ohne `--strict`.
4. **Öffne einen Pull Request** mit der Vorlage für Pull Requests. Die CI prüft deine Datei, ein Maintainer prüft die fachliche Richtigkeit.

## Dateiformat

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

Das Beispiel enthält Kommentare zur Erklärung. Entferne diese Kommentare in der eigentlichen JSON-Datei.

- **Komponenten** haben das Format `id|Label|shape|caption`. Die `id` besteht aus Kleinbuchstaben und Ziffern (höchstens 16 Zeichen). Zulässige Formen: `rect diamond ellipse cylinder cloud actor service queue db parallelogram document cache gateway lb mobile browser function storage cdn container cluster wf_trigger wf_action wf_condition wf_loop wf_wait`.
- **Verbindungen** haben das Format `from>to|protocol|label`. Zulässige Protokolle: `http grpc event sql stream mcp file`.
- Mit `{{key}}` verweist du in Titeln, Beschriftungen und Beschreibungen auf einen Parameter. Verwende jeden deklarierten Parameter. Der Text muss sich mit jeder Option noch gut lesen lassen.
- Verwende 3 bis 8 Ebenen und 14 bis 40 Komponenten. Jede Komponente muss verbunden sein. Die Anzahl der Verbindungen muss mindestens der Anzahl der Komponenten minus zwei entsprechen.

## Qualitätsanforderungen

Die Vorlage soll konkret und technisch korrekt sein. Verwende keine Platzhaltertexte, kopierten proprietären Diagramme oder Logos. Halte Beschriftungen kurz, damit sie in die Symbole passen. Neue Beiträge ab dem 18.12.2026 stehen unter der Quantangle Source-Available Contributor License (LICENSE) und dem [Quantangle Contributor Agreement](https://quantangle.ai/creators/agreement); Inhalte von vor diesem Datum behalten ihre MIT-Lizenz (NOTICE).

## Was passiert nach dem Merge?

Maintainer übernehmen akzeptierte Vorlagen in Quantangle. Dort erhalten sie eine eigene Seite und erscheinen auf dem Marktplatz unter dem passenden Themenfilter. Bei kostenpflichtiger Nutzung gilt für Mitwirkende die bestehende [nach Wertstufen gestaffelte Vergütung für Creator](https://quantangle.ai/creators). Dieses Repository legt keine neuen Zahlungsbedingungen fest.

## Weitere Möglichkeiten mitzuhelfen

Unter [`good first issue`](https://github.com/Quant-angle-ai/templates/labels/good%20first%20issue) findest du Aufgaben für den Einstieg: neue Themenbereiche, Übersetzungen dieser Dokumentation, Barrierefreiheit und kleine Verbesserungen an den Werkzeugen.
