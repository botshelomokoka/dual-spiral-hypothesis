# Product Requirements: Research Atlas

## Product summary

The Research Atlas is a static, browser-based interface for navigating the
Dual-Spiral Hypothesis research corpus. It makes candidate study windows,
proposed mechanisms, source-check status, candidate constructs and canonical
documents legible in one place.

It is a research navigation product, not an analytical dashboard. It must not
calculate the proposed friction ratio, display fabricated data, imply causal
results, forecast stability or treat visual emphasis as evidence strength.

## Problem

The research is distributed across written documents with different evidence
levels and unresolved claims. A reader needs a fast way to understand:

- what the project is testing and what remains hypothetical;
- which mechanisms and study periods are candidates;
- what sources have actually been checked and at what level;
- which measures remain proposed and why they are difficult;
- where to read the authoritative research record.

## Users and needs

### Research contributor

Needs to discover and update source/measure entries, preserve provenance and
avoid contradictory status labels.

### Critical reviewer

Needs to identify limitations, unreviewed full texts, weak proxies and
falsification requirements without having to infer them from visual styling.

### General reader

Needs an accessible overview, plain-language explanations and direct links to
the underlying records without being presented an unsupported score.

## Goals

1. Provide an accurate orientation to the current research corpus.
2. Distinguish proposed ideas from checked metadata, abstracts and source
   documentation.
3. Make source and measure records searchable and filterable without a
   backend.
4. Link every summarized area to its canonical research document or source.
5. Work offline after the repository is available locally.

## Non-goals

- Computing or visualizing a friction index, risk score, forecast or
  cross-era trend from unvalidated variables.
- Downloading, storing, reproducing or redistributing third-party datasets.
- Claiming a systematic review, empirical validation, causal identification
  or generalization.
- Replacing the research charter, audit files, literature protocol, source
  register or measurement register.
- Automatically scraping research documents or remote source pages.

## Functional requirements

- **F-01 — Project stance:** state prominently that the hypothesis is
  unvalidated and that the atlas is exploratory.
- **F-02 — Study windows:** show all four candidate windows and label the
  2026–2035 range as scenario-only. Identify the shared 2026 boundary.
- **F-03 — Mechanism map:** display the candidate demand → workload →
  response → timing → independent-outcome sequence, possible buffers and
  feedback. Label arrows as hypotheses.
- **F-04 — Evidence browser:** show source type, verification stage,
  summary, limit and a relevant source/audit link. Support text search and
  source-type and evidence-stage filters.
- **F-05 — Measure browser:** show construct, candidate indicator, research
  role and key limitation. Support text search and role filtering. Clearly
  mark all entries as proposed.
- **F-06 — Research library:** provide direct links to the core charter,
  methods, audits, measurement register, roadmap, bibliography and policies.
- **F-07 — Empty results:** display a helpful message when filters return no
  records.
- **F-08 — Provenance date:** show when the source-status snapshot was checked
  and remind readers to re-check version-specific terms at use.
- **F-09 — Safe links:** external links open in a new tab with appropriate
  `rel` attributes; internal links remain within the repository.

## Quality requirements

- **Q-01 — Lightweight:** no framework, package installation, backend, remote
  font, CDN or network request is required for the page to render and filter.
- **Q-02 — Responsive:** support narrow mobile, tablet and desktop layouts;
  only the wide causal diagram may require horizontal scrolling.
- **Q-03 — Accessible:** target WCAG 2.2 AA. Use semantic headings and
  controls, keyboard-visible focus, text labels in addition to color, useful
  empty states, accessible diagram title/description and reduced-motion
  support. Do not claim conformance until manual and assistive-technology
  checks are performed.
- **Q-04 — Evidence-safe:** no chart implies values, estimates, weights,
  rankings or thresholds that have not been independently defined and
  measured.
- **Q-05 — Maintainable:** keep source/measure metadata explicit and identify
  its canonical research record. Updating a summary requires checking it
  against that record.
- **Q-06 — Privacy:** do not collect user input beyond in-page search/filter;
  do not transmit it or add analytics.

## Acceptance criteria

1. Open `index.html` directly in a modern browser with network access disabled:
   the static shell, mechanism diagram, local navigation and styles load.
2. With JavaScript enabled, all mapped source and candidate-measure cards
   render; changing either search or select controls updates the visible
   records and count.
3. Searching for an unmatched term shows the relevant empty state.
4. The page labels all four windows correctly and does not present the future
   window as an observation.
5. The causal map, source cards and measure cards include the uncertainty
   caveats specified above.
6. No composite score, plotted empirical series or threshold appears.
7. All internal research-library links resolve to files in the repository.
8. At 320 px, 768 px and 1280 px viewports, content remains readable without
   page-level horizontal overflow; the diagram is independently scrollable.
9. Keyboard users can reach and operate every search, select and link;
   status is understandable without color.
10. Manual accessibility review is recorded before any public claim of WCAG
    conformance.

## Ownership and change control

The written research documents are authoritative. The source and measure
arrays in `app.js` are currently curated summaries, not automatically
generated data. Keep them synchronized with the source audit, bibliography
and measurement register. A change to a research claim requires updating its
source record first, then updating the atlas summary.

## Deferred

- Charting measured time series, until a specific case passes the research
  feasibility gate.
- Full-text search across all research documents.
- Automated extraction from Markdown or CSV.
- Server-side APIs, user accounts, analytics and downloadable datasets.
