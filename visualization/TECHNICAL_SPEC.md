# Technical Specification: Research Atlas

## Architecture

The first release is a static client-only page:

```text
index.html
  ├── styles.css
  ├── app.js
  └── inline SVG mechanism illustration
```

The page uses standard HTML, CSS, SVG and browser JavaScript. No build system,
package manager, framework, backend, remote script, analytics or data service
is required. It can be opened as a local file or served as static repository
content.

## Content model

`app.js` currently contains two curated arrays.

### Source record

| Field | Meaning |
| --- | --- |
| `title` | Human-readable source or dataset title |
| `kind` | Filter key: `dataset`, `study` or `archive` |
| `kindLabel` | Display category |
| `status` | Filter/style key: `checked`, `abstract`, `metadata` or `limited` |
| `statusLabel` | Plain-text evidence/access state |
| `summary` | Narrow summary of what the source supplies or reports |
| `limit` | Critical scope, access or inference limitation |
| `href` | Source-owner URL or in-repository audit |

### Measure record

| Field | Meaning |
| --- | --- |
| `name` | Candidate construct from the measurement register |
| `group` | Filter key: `demand`, `capacity`, `moderator` or `outcome` |
| `role` | Human-readable role |
| `indicator` | Candidate observable indicator |
| `limit` | Primary measurement caveat |

These arrays are a curated view, not a replacement for the bibliography,
source audit or CSV register. Their names, status, scope and limitations must
be checked against those records during updates.

## Rendering and safety

- Create cards with DOM APIs and `textContent`; do not render user-entered
  search text as HTML.
- Search terms are used only for in-memory filtering.
- Source links are curated constants. External links use
  `rel="noopener noreferrer"` and open separately.
- No remote calls occur when the page loads or filters.
- Do not inject third-party scripts or content without reviewing licensing,
  privacy and supply-chain effects.
- No user data, telemetry, cookies or persistence are collected.

## Performance and compatibility

- Initial interface is bounded by the static page and local arrays; there is
  no network dependency or asynchronous data load.
- `replaceChildren`, `addEventListener`, standard form controls and inline SVG
  are used; target current evergreen browsers.
- Responsive layouts use CSS grid and a small set of breakpoints. The
  mechanism diagram is the only intentionally horizontally scrollable region
  on narrow screens.
- Avoid animations or effects that are necessary to understand the content.

## Validation

For each release:

1. Run workspace diagnostics on HTML, CSS, JavaScript and Markdown.
2. Confirm all source and measure entries have valid filter keys and complete
   display fields.
3. Confirm record names/limitations against the canonical documents.
4. Manually open the page offline and exercise each search, select and empty
   state.
5. Check internal links and viewport behavior at 320 px, 768 px and 1280 px.
6. Keyboard-test navigation and filters; inspect focus visibility and
   screen-reader descriptions.
7. Check the browser network panel for no unsolicited requests.
8. Record accessibility review results; do not state WCAG conformance before
   manual review.

There is no quantitative-data validation or chart test because this release
does not display empirical series.

## Extension gates

- **Data loading:** replace curated arrays with generated or fetched records
  only after defining a canonical schema, validation, provenance fields and
  offline behavior.
- **Quantitative charts:** use only after a bounded study has data that pass
  the research feasibility and provenance gates. Preserve units, sample
  coverage and uncertainty visibly.
- **Chart library:** reassess uPlot for a focused time-series need or Chart.js
  for multiple standard chart types. Do not add a dependency merely to make
  the current proposal look quantitative.
- **Diagram library:** Mermaid may be useful for text-authored static
  diagrams, but the current custom diagram is small and needs no runtime.

## Deployment

The atlas can be hosted as static files. The repository's research and dataset
licences remain separate: publishing the UI does not grant rights to
redistribute third-party data. Keep only source links and appropriately
licensed project-authored summaries in the atlas.
