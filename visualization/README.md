# Research Atlas

The atlas is a static, evidence-aware front end for navigating the Dual-Spiral
Hypothesis research. It visualizes candidate windows, the proposed mechanism,
source-check stages and candidate measures. It does not calculate the draft
friction ratio, assign a risk score, or claim empirical findings.

Open `index.html` directly in a modern browser. It uses local HTML, CSS,
JavaScript and SVG only; no package installation, build step, backend, remote
font or CDN is required. Search and filters run in the browser.

The [product requirements](./PRD.md), [design specification](./DESIGN_SPEC.md)
and [technical specification](./TECHNICAL_SPEC.md) define its scope and
acceptance criteria. Project-wide research requirements are in
[`research/PROGRAM_SPEC.md`](../research/PROGRAM_SPEC.md).

## Why native SVG and browser APIs

The current material is a collection of research documents and proposed
constructs, not an analyzed time series. A charting package would add a
dependency without a defensible quantitative chart to draw. The first version
uses browser-native SVG and JavaScript:

| Option | Useful for | Decision for this project |
| --- | --- | --- |
| Native HTML, CSS, SVG and JavaScript | Accessible diagrams, timelines, cards and filtering without a third-party runtime | Use now: zero package dependencies, works offline, and keeps diagrams inspectable as text |
| Mermaid | Text definitions rendered as diagrams, including SVG output | Good for document diagrams; not needed for this custom, filterable evidence atlas |
| Chart.js | A maintained library with common interactive chart types and MIT licensing | Reconsider when a specified dataset and valid quantitative series exist; no scores or empirical series are currently approved |
| uPlot | A small MIT-licensed library focused on fast time-series charts | A plausible later option for measured, versioned time series—not for the present evidence map |

This is a minimal, reversible choice, not a claim that native SVG is always
better. If the project reaches a measured time-series stage, add a focused
charting dependency only after data provenance, units and a suitable analysis
are established.

## Evidence and maintenance rules

- The written research documents are authoritative. `app.js` is a curated
  navigation snapshot; update its source and measurement records alongside
  their underlying documents.
- Statuses describe what was checked, not whether a claim is true. Abstract
  findings are attributed to the source and must not be presented as
  independently replicated.
- The mechanism diagram contains proposed arrows. It is not a causal model
  estimated from data.
- Candidate windows are not proof of cross-era comparability. The 2026–2035
  window is for scenarios only.
- All candidate constructs remain proposed. Do not interpret their count or
  visual prominence as evidence of importance or validity.

## Software references

- [MDN: SVG](https://developer.mozilla.org/en-US/docs/Web/SVG) describes SVG
  as text-based and interoperable with CSS, the DOM and JavaScript.
- [Mermaid quick start](https://mermaid.js.org/intro/) documents text-to-SVG
  and plain-text diagram rendering.
- [Chart.js documentation](https://www.chartjs.org/docs/latest/) documents
  its chart types, canvas rendering, MIT license and release practices.
- [uPlot project](https://github.com/leeoniya/uPlot) describes its focus on
  small, fast time-series charts and lists its MIT license.
