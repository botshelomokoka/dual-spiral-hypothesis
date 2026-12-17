# Design Specification: Research Atlas

## Design principles

1. **Evidence before drama:** show status and limitations, not a crisis gauge.
2. **Candidate is not finding:** proposed windows, arrows and measures carry
   explicit labels.
3. **Trace to the source:** the atlas summarizes; linked research documents
   remain authoritative.
4. **Accessible by default:** semantic HTML first, inline SVG where a visual
   adds explanatory value, and no color-only meaning.
5. **Small and reversible:** use native browser features until real data
   requires a charting library.

## Information architecture

1. **Orientation:** proposition status, purpose and research guardrails.
2. **Study windows:** four candidate periods; scenario-only future horizon;
   explicit 2026 boundary note.
3. **Mechanism:** a labeled, non-estimated causal hypothesis map and
   interpretation notes.
4. **Evidence:** searchable cards filtered by source type and verification
   stage.
5. **Measures:** searchable candidate constructs grouped by research role,
   with indicators and limitations.
6. **Guardrails:** concise reminders distinguishing trust, connectivity,
   missing records and queue thresholds from stronger claims.
7. **Research library:** direct navigation to primary project records and
   policies.

## Layout and responsive behavior

- Use a centered, wide desktop content area with generous section spacing and
  a restrained sticky navigation bar.
- Use a two-column hero on wide screens; stack the status panel below the
  introduction on narrow screens.
- Use four equal cards for study windows on wide displays, two columns on
  medium displays and one column on small displays.
- Use three columns for evidence, measures and document links on wide
  displays, collapsing to two and then one column.
- Keep the causal diagram in a horizontally scrollable region at narrow
  widths, with a descriptive title, description and adjacent explanatory
  caption.
- Respect the 2026 overlap as a textual boundary, not a proportional chart
  suggesting the two windows are comparable observations.

## Visual language

- **Primary ink/navy:** project identity and headings.
- **Teal:** navigational emphasis and research activity; never a truth or
  support score.
- **Blue:** historical candidate/hypothesis labels.
- **Amber:** unresolved, access-limited or scenario-only states.
- **Neutral surfaces:** documents, measure cards and background.
- **Status labels:** always include text. Color may reinforce but never replace
  labels such as “Abstract checked” or “Access unresolved”.
- **Typography:** system sans-serif for interface text; restrained serif
  accent for the hero, not for dense records.
- **Motion:** no essential animation. Honor `prefers-reduced-motion`.

## Mechanism diagram semantics

- Solid arrows indicate the sequence proposed for investigation; they are not
  estimated causal effects.
- The dashed moderator connector denotes a candidate moderating role.
- The feedback connector is dashed and labeled as a hypothesis.
- The outcome is explicitly called an independent measure.
- Do not use line thickness, node size or color to imply estimated effect,
  probability or importance.

## Interactions

- Main navigation uses in-page anchors.
- Evidence search matches source title, summary, limitation and type; selects
  filter by source kind and verification stage.
- Measurement search matches construct, role, indicator and limitation;
  select filters by role.
- Result counts update with filters and use a polite live region.
- Empty states explain that current filters found no records.
- External source links open a new tab; internal research links stay local.
- All interactions remain keyboard-operable with visible focus.

## Accessibility

Target WCAG 2.2 AA, subject to future manual verification. The page uses a
skip link, semantic landmarks, heading hierarchy, explicit form labels,
keyboard focus styling, text status labels, SVG `title`/`desc`, a visible
diagram caption and reduced-motion CSS. The diagram must still be understandable
from its text description and caption; color is not the sole encoding.

## Content rules

- Use “candidate”, “proposed”, “abstract reports” and “documentation checked”
  precisely.
- Never describe abstract-level results as independently verified.
- State the evidence snapshot date and link to source terms.
- Do not abbreviate a source limitation if the summary could then imply that a
  proxy measures the target construct.
- Avoid showing raw counts as project progress or scientific confidence.

## Current implementation mapping

| Design element | Implementation |
| --- | --- |
| Page shell and semantic sections | `index.html` |
| Responsive tokens, layouts, focus and reduced motion | `styles.css` |
| Search, filters and curated cards | `app.js` |
| Research and technology rationale | `README.md` and `TECHNICAL_SPEC.md` |
