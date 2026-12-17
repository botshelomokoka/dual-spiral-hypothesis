# Research task backlog

## Status and source

This backlog captures suggestions in the user-provided “Pasted text #1”.
Those suggestions are leads to investigate, not verified claims, approved
methods, or changes to the project's research direction. The attachment was
read in full. Tasks are also tracked in the active session todo list.

The initial triage confirmed a useful issue already recorded in the README:
the candidate friction ratio places institutional latency in the denominator,
which reverses the verbal interpretation if larger latency means slower
adaptation. Other claims and recommendations below remain open until checked
against primary sources, data documentation, and method-specific assumptions.

## Priority tasks

### 1. Verify literature claims and assess novelty

- [ ] Verify each citation, edition, publication date, and the claim attributed
  to it; distinguish books, primary studies, reviews, and commentary.
- [ ] Read and extract relevant arguments from the proposed literature
  clusters: communication and epistemic systems; institutions and state
  capacity; complexity, cybernetics and energy; structural-demographic and
  geopolitical explanations; technological-financial cycles; and digital
  information systems.
- [ ] Seek contrary findings, boundary conditions, and prior formulations
  before claiming the Dual-Spiral idea is novel.
- [ ] Test whether the proposed non-additive interaction among expansion,
  verification/trust, and energy headroom is a genuinely distinct prediction
  or a restatement of established mechanisms.
- [ ] Decide whether the useful contribution is a distinct mechanism or
  prediction, a synthesis, or an application of established frameworks.
- **Do not assume:** a table of famous authors establishes a coherent
  literature review or proves that a proposed construct is new.

### 2. Audit equations, constructs, and thresholds

- [ ] Independently derive the signs and units for the draft friction ratio;
  determine whether any component can be measured consistently across cases.
- [ ] Compare the proposed adaptation/propagation timescale ratio, verification
  workload/service ratio, and non-compensating stress vector as alternatives.
  Keep them as candidates, not adopted models.
- [ ] Verify the queueing claim under explicit arrival, service, stationarity,
  buffering, abandonment, and finite-capacity assumptions.
- [ ] Treat a utilization value near one as model-specific. Do not adopt
  `0.7–0.85`, `R_time > 1`, or any other value as a general threshold without
  theoretical derivation and independent calibration.
- [ ] Review whether an energy-maintenance share is a valid, observable
  construct and whether it is distinct from energy return, reserve capacity,
  and access to energy.
- **Do not assume:** dimensional cleanliness alone proves construct validity,
  causality, or a critical threshold.

### 3. Audit measurement, uncertainty, and data provenance

- [ ] Assess the suggested T1–T5 evidence tiers and adapt them only if they
  improve source provenance and uncertainty reporting.
- [ ] Review the proposed variable schema, stock/flow matching, normalization,
  cross-era transformations, missing-data flags, and uncertainty propagation.
- [ ] Distinguish forecast leakage from descriptive full-period scaling:
  fit preprocessing on training data for held-out prediction, but do not
  impose a blanket prohibition on descriptive normalization without
  explaining the inferential risk.
- [ ] Check stock/flow ratios for meaningful units and interpretation;
  some, such as a compatible backlog-to-clearance rate, produce a meaningful
  duration.
- [ ] Test whether historical variables can be operationalized without
  hindsight-coded onset dates or outcomes.
- [ ] Audit each candidate data family by source, version, coverage, units,
  access, redistribution terms, licensing, and known reconstruction error
  before downloading or incorporating it.
- **Initial recheck:** official documentation states that MPD 2023 covers 169
  countries through 2022 and is CC BY 4.0 with specific attribution
  requirements; UCDP's download center states CC BY 4.0 with dataset-specific
  citations; COW prohibits commercial use and redistribution without written
  permission. WVS Wave 7 is a 2017–2022 set of 64 country/society surveys with
  registration and a non-redistribution licence; ITU's official page links
  global/regional ICT series through 2026, but its DataHub and data-specific
  reuse terms were not accessible. Neither source directly measures
  verification capacity. See `DATA_SOURCE_AUDIT.md`; these checks do not
  approve a particular variable or dataset for use.
- [ ] Keep source data, derived data, codebooks, and scripts traceable; do not
  silently impute, standardize across future observations, or treat missing as
  zero.
- **Do not assume:** a named repository or database is current, comparable,
  open-licensed, or suitable for every variable in every era.

### 4. Test historical cases and counter-cases

- [ ] Independently source and date the proposed print-era, industrial,
  financial, geopolitical, and digital episodes.
- [ ] Reassess the causal account linking print to religious conflict and
  institutional change; distinguish chronology from causal evidence.
- [ ] Read Dittmar (2011) and other print-history research for measured
  economic/institutional effects; do not treat an economic effect as evidence
  for the proposed conflict or coordination mechanism.
- **Initial recheck:** RePEc's abstract for Dittmar (2011) reports that
  European cities with presses established in the 1400s grew 60% faster during
  1500–1600 than otherwise similar cities, reports no prior growth advantage
  for adopters, and describes distance from Mainz as an instrument. This is an
  author-reported abstract result, not an independent reproduction or our
  assessment of the instrument; the subscriber-restricted full text and its
  robustness checks remain unread.
- [ ] Read Becker, Pfaff, and Rubin (2016), a survey of social-science work on
  Reformation adoption, diffusion, and socioeconomic consequences; use its
  references to identify primary studies, rival explanations, and gaps. The
  abstract was verified, but the review and cited evidence have not yet been
  read in full.
- [ ] Reassess the “Westphalian sovereignty” framing and the claimed
  institutional transition around 1648 against historical scholarship.
- **Initial recheck:** Crossref's abstract for Osiander (2001) explicitly
  disputes a simple 1648-to-modern-sovereignty origin story. This is a
  counterargument to investigate, not a settled historiographical conclusion;
  the full article and opposing scholarship remain unread.
- [ ] Evaluate proposed counter-cases (including Dutch, Tokugawa, Swiss/Nordic,
  Y2K, and digital-protocol examples) using the same definitions of stress,
  adaptation, and failure as the crisis cases.
- [ ] Search for negative cases and cases of strain without the proposed
  mismatch; account for reporting, survival, and selection bias.
- **Do not assume:** an example is a counter-case because it is described as
  stable, or a crisis because it is historically prominent.

### 5. Evaluate rival explanations and falsification rules

- [ ] Compare the proposed null and rival explanations (energy/climate,
  demographic/fiscal, technological-financial, geopolitical, and exogenous
  shock) with domain-appropriate sources and measurable predictions.
- [ ] Review each proposed F1–F7 “kill condition” for construct validity,
  sample size, uncertainty, power, and pre-specification.
- [ ] Replace arbitrary case counts, date-window shifts, statistical cutoffs,
  and “non-significant means false” rules with effect ranges and
  design-specific decision criteria.
- [ ] Distinguish predictive precedence, causal identification, interaction
  effects, robustness, measurement reliability, and incremental value.
- [ ] Maintain a failed-tests ledger if empirical analyses begin; record
  null, reversed, fragile, and inconclusive results rather than pruning them.
- **Do not assume:** Granger precedence establishes causality, a factor
  analysis validates constructs, or one composite score can fairly represent
  every competing theory.

### 6. Assess the proposed analysis methods

- [ ] Determine whether the eventual case count and coding support QCA and
  whether calibration, necessity/sufficiency, and limited diversity are
  defensible.
- [ ] Assess competing-risk event-history models only if event definitions,
  risk sets, timing, covariates, and event counts support them; regularization
  cannot repair invalid or sparse measures.
- [ ] Permit simulation only after specifying and validating a model, its
  parameter uncertainty, and a reason simulation answers a question the
  simpler analyses cannot.
- [ ] Evaluate leave-one-era-out validation against era count, measurement
  invariance, and dependence between periods; three broad eras cannot by
  themselves establish universal cross-era generalization.
- [ ] Assess time-series stationarity, structural breaks, common trends, and
  sample length before selecting unit-root or cointegration tests.
- [ ] Use global sensitivity analysis only with justified input distributions
  and a defined model; use DAGs and sensitivity metrics only when their
  assumptions fit the design.
- **Do not assume:** E-values apply to every estimand or design, or that
  methods named in a proposal are automatically appropriate.

### 7. Scope prospective scenarios cautiously

- [ ] Treat 2026–2031 scenario archetypes as exploratory scenarios, not
  forecasts or statements about current trends.
- [ ] For any prospective monitoring, define an observable indicator, source,
  baseline, update cadence, uncertainty, and disconfirmation criterion before
  observing the result.
- [ ] Resolve the overlap among the 1970–2026 historical window, the
  2026–2035 scenario window, and a 2026–2031 monitoring period; record an
  exact start date and identify which 2026 observations are already known.
- [ ] Test whether the proposed 2029 disconfirmation triggers are measurable,
  non-arbitrary, and distinct from the outcomes being explained.
- [ ] Avoid assigning likelihoods or a preferred scenario without an
  evidence-based forecasting design.

### 8. Review repository and administration suggestions

- [ ] Consider proposed additions such as a full literature synthesis,
  preregistration, failed-tests ledger, coding rubric, and register schema
  after their prerequisites exist.
- [ ] Review citation metadata and licensing fields against their standards;
  preserve the separate code and research-material licences.
- [ ] Make milestone, issue, release, or GitHub-write changes only when
  repository access and project governance support them.
- **Do not assume:** administrative gates, file names, or a suggested GitHub
  workflow improve the research unless they solve a real reproducibility or
  coordination need.

## Completion rule

Mark a task complete only after recording sources, verification level,
important disagreement or uncertainty, and the resulting change (or reason
for not changing the research). A bibliography or list of candidate datasets
is not, by itself, a completed review or data audit.
