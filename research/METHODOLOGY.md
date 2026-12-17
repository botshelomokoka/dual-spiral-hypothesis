# Methodology

## Status

This document defines a research workflow, not a completed study. No data have
been analyzed and no empirical result is claimed here. The workflow is intended
to reduce retrospective fitting and to make revisions auditable.

## 1. Specify the claim

Before selecting outcome data for a confirmatory test, document:

- the system and unit of analysis;
- the scale or reach dimension being studied;
- coordination, verification and institutional mechanisms that could link
  expansion to strain;
- the strain outcome and its measurement;
- the expected time ordering and plausible lag;
- scope conditions, exclusions and the period of observation;
- at least one credible competing explanation and one null model.

Distinguish a general exploratory question from a confirmatory prediction.
Record hypotheses, exclusions, transformations and analysis choices in a
dated protocol before testing when feasible. Label analyses made after seeing
outcomes as exploratory.

## 2. Review evidence and select cases

Use the protocol in `LITERATURE_REVIEW_PROTOCOL.md` to search and screen
research. Select cases using stated criteria rather than choosing only
well-known crises or apparent successes. Include cases with expansion but no
observed strain, and cases of strain without the proposed expansion where
evidence permits.

For historical comparison, state what is being held comparable and what
cannot be harmonized. Do not treat calendar-period labels as equivalent
observations or presume that records have comparable coverage.

## 3. Operationalize constructs

Maintain one record per proposed measure in `MEASUREMENT_REGISTER.csv`.
Document the construct, indicator, unit, source, temporal and spatial
coverage, transformations, uncertainty, missingness and known validity
limitations. Keep raw observations separate from derived measures.

Do not combine indicators into a composite score until the construct,
direction, normalization, weighting and validation procedure are justified.
Check whether a candidate measure is an input, mechanism, outcome, confounder
or proxy; avoid using the same evidence to define both the proposed gap and
the outcome it is meant to explain.

## 4. Gather and preserve data

Follow `data/README.md`. Retain source-level provenance, retrieval dates,
versions, licences, units and transformation history. Record missing or
inaccessible observations rather than silently imputing or substituting
values. Document any estimation or imputation and report sensitivity to it.

Assess measurement error, changing definitions, survivorship and archival
selection. A missing historical record is not evidence that an event did not
occur.

## 5. Analyze alternatives

Begin with descriptive summaries and data-quality checks. Use analysis methods
appropriate to the measurement level, time structure and sample size. Do not
interpret correlation as causation without a design that supports causal
identification and explicit treatment of confounding, reverse causality and
selection.

Evaluate the proposed explanation against:

- a null model that does not include the hypothesized capacity gap;
- plausible domain-specific explanations;
- relevant baseline or trend models;
- alternative measures and defensible lag specifications.

Choose evaluation criteria before comparing predictive performance where
feasible. Use held-out cases, periods or other out-of-sample strategies when
the amount and structure of evidence permit. State when they do not.

## 6. Treat the candidate friction ratio cautiously

The README gives an initial candidate expression,
\(F = (V \cdot S_{\text{norm}})/(I \cdot E_{\text{buffer}} \cdot T)\).
It is a research prompt, not a validated index. Before any calculation,
specify every variable, its unit, direction, time basis, normalization and
evidence. Check dimensional consistency and whether the expression's
mathematical direction matches the verbal meaning of each construct. In
particular, latency, capacity and buffer measures must not be substituted for
one another or assigned directions by convenience.

The suggested \(F > 1\) threshold has no established scientific status. Do not
use it to label a system as safe, unstable or in transition without independent
theoretical and empirical justification. The ratio may be revised or rejected.

## 7. Uncertainty, robustness and reporting

Report uncertainty intervals or other suitable uncertainty summaries, data
limitations, alternative operationalizations and sensitivity analyses.
Distinguish robust findings from results that depend on a particular
definition, source or modeling choice. Explain null, mixed and contradictory
results without redefining the hypothesis after the fact.

Release code, derived data and analysis materials when lawful and safe.
Document non-releasable materials and provide reproducible descriptions where
possible. Follow the policies in `data/README.md`, `references/README.md` and
`models/README.md`.
