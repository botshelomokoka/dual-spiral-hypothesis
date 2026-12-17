# The Dual-Spiral Hypothesis

**Working title:** Measuring the tension between expanding system scale and changing coordination capacity (1450–2035).

## Status

This is an independent, open research project. The Dual-Spiral Hypothesis is a proposition under investigation, not an established scientific result. The project is designed to test, challenge, refine or reject it.

[Open the visual research atlas](visualization/index.html) to explore the candidate study windows, proposed mechanism, evidence checks and measurement register.

## Working proposition

Complex systems may experience increasing coordination strain when the rate at which their physical, economic and informational reach expands exceeds the capacity of their coordination, verification and governance structures to adapt.

## Research questions

1. Can system scale and coordination capacity be operationalized using observable, historically comparable measures?
2. Which distinct velocities matter: information transmission, decision-making, verification, settlement and institutional adaptation?
3. Under what conditions, if any, does a widening gap produce measurable strain?
4. Does the proposition explain observations better than competing explanations?
5. Does it generalize to cases not used to formulate it?
6. What evidence would falsify it?

## Candidate study windows

- 1450–1648: print, information diffusion, political/religious conflict and institutional change.
- 1840–1945: industrialization, rail, telegraph, energy systems, finance and international institutions.
- 1970–2026: computing, telecommunications, global networks, finance, algorithmic systems and AI.
- 2026–2035: scenario analysis only; no future transition date or outcome is assumed.

These windows are candidates, not proof of a common mechanism.

## Initial proposed friction ratio (Formally Retired)

\[
F = \frac{V \cdot S_{\text{norm}}}{I \cdot E_{\text{buffer}} \cdot T}
\]
This draft expression has been **formally audited and retired (`models/FAILED_TESTS_LEDGER.md` FT-01)**: placing latency in the denominator reverses directionality, symmetric multiplication falsely implies energy reserves can cancel missing verification time (disproved via Hopfield kinetic proofreading in `research/CROSS_DOMAIN_FRONTIERS.md`), and universal utilization cutoffs fail under Kingman queueing variance (`research/CRITICAL_CHALLENGES_AND_EXPANSION.md`). Empirical testing tracks the **component vector** separately (arrival rate, verified throughput, backlog age, triage abandonment, and downstream failures).

## Principles

- Falsifiability takes priority over confirmation.
- Compare credible competing explanations and null models.
- Maintain a shared chronological spine (`timeline root = 1`) while staying open-minded to divergent mechanisms and effects across domains and viewpoints.
- Distinguish observed, derived, estimated, interpreted and projected information.
- Preserve source provenance, units, transformations and uncertainty.
- Avoid retrospective fitting, arbitrary scores and unsupported causal claims.
- Use out-of-sample tests where feasible.
- Publish negative, inconclusive and contradictory results (`models/FAILED_TESTS_LEDGER.md`).
- Respect third-party copyright, privacy and dataset terms.
- Keep the research independent of commercial or ideological objectives.

## Repository map

- `research/CHARTER.md`: scope, proposition and research questions.
- `research/PROGRAM_SPEC.md`: research-program requirements, evidence states and acceptance gates.
- `research/METHODOLOGY.md`: staged research and analysis workflow.
- `research/FALSIFIABILITY.md`: tests, competing explanations and disconfirmation criteria.
- `research/LITERATURE_REVIEW_PROTOCOL.md`: reproducible protocol for a future literature review.
- `research/RESEARCH_EXPANSION.md`: exploratory synthesis, mechanism map and critical questions.
- `research/PROPOSAL_AUDIT.md`: source and methods audit of the new research suggestions.
- `research/CRITICAL_CHALLENGES_AND_EXPANSION.md`: mathematical/historical disproofs, prior-art novelty audit, counter-cases, and bounded empirical pilot feasibility.
- `research/CROSS_DOMAIN_FRONTIERS.md`: thermodynamic kinetic-proofreading proof, immunology, AI model collapse, arXiv/OpenAlex, NVD/KEV, and LEO orbital synthesis.
- `research/TESTING_ROADMAP.md`: staged plan for selecting and testing an empirical pilot.
- `research/TASKS.md`: verification backlog derived from research suggestions and empirical audits.
- `research/DATA_SOURCE_AUDIT.md`: source-level checks for candidate historical and conflict datasets.
- `research/MEASUREMENT_REGISTER.csv`: candidate constructs, indicators and operationalization status.
- `data/fetch_empirical_pilots.mjs` & `data/README.md`: reproducible public-domain data ingestion and provenance log (NIST NVD, CISA KEV, arXiv, OpenAlex).
- `models/stage3_pilot_spec.md`, `models/run_empirical_tests.mjs`, `models/EMPIRICAL_PILOT_RESULTS.md` & `models/FAILED_TESTS_LEDGER.md`: Stage 3 quantitative tests, null-model comparisons, and disconfirmations.
- `visualization/README.md`: software choice, scope and maintenance rules for the visual research atlas.
- `visualization/index.html`: interactive, dependency-free research atlas for candidate windows, live 3D dual-spiral explorer, evidence checks and measures.
- `visualization/PRD.md`: users, product scope, functional requirements and acceptance criteria.
- `visualization/DESIGN_SPEC.md`: information architecture, visual language, interaction and accessibility.
- `visualization/TECHNICAL_SPEC.md`: implementation architecture, content model, safety and validation.
- `references/README.md`: source-register and citation requirements.
- `references/SCOPING_BIBLIOGRAPHY.md`: initial source leads and verification status across historical, network, thermodynamic, biological, and AI literature.
- `data/README.md`: data provenance, rights and handling policy.
- `models/README.md`: model-development and validation gate.

## Licensing

Original research text and non-software materials: CC BY 4.0, subject to `LICENSE-RESEARCH.md`.
Original code: MIT, see `LICENSE-CODE`.
Third-party materials retain their own rights and terms. Citation does not grant redistribution rights.

## Citation

See `CITATION.cff`. Cite the specific version used.

## Disclaimer

This repository contains research hypotheses and working methods. It does not claim scientific consensus or provide guaranteed forecasts or professional advice.
