# Changelog

## [v1.0.0-challenge] — 2026-12-17

### Added
- **Top-Level Challenge Specification (`CHALLENGE.md`):** Formal Track 2 open falsification challenge, four time-stamped 2027–2028 empirical bounties, and local reproduction instructions.
- **Standalone CISA / FIRST Practitioner Mini-Benchmark (`benchmarks/nvd_kev/`):**
  - `run_nvd_kev_benchmark.mjs`: reproducible census script quantifying NIST NVD 2.0 backlog (`60.63%` unanalyzed in 2026, `80.62%` peak in Nov 2026), dual-track CISA KEV triage (`OR = 46.0×`, 95% CI `26.3–80.5`), and sensitivity comparison against prior non-`Received` cuts.
  - Standalone practitioner explorer served at `/benchmarks/nvd_kev/` and `GET /api/benchmarks/nvd-kev`.
- **Programmable Verification-Dynamics Engine (`engine/dual_spiral_engine.mjs`):**
  - Trajectory rollout solver (`2026–2046`), `8×8` (64-cell) bifurcation phase-space sweep, Detection-Lag blindspot calculator, and minimum Pareto intervention optimizer across 6 calibrated sectors (`POST /api/engine/simulate`, `POST /api/engine/sweep`, `GET /api/engine/profiles`).
- **Unified Theory Synthesis & Interactive Arena (`research/UNIFIED_THEORY_SYNTHESIS.md`, `/api/challenges`, `/api/verify-live`):**
  - Head-to-head 6-framework juxtaposition matrix, real-time `arXiv` / `OpenAlex` / `CISA KEV` verification runner, and persisted community proof/disproof ledger.
- **External Submissions Drafts (`submissions/`):**
  - `submissions/SFI_TRACK1_BRIEF.md` (Complexity Science / Santa Fe Institute Track 1 brief).
  - `submissions/COS_OSF_PREREGISTRATION_2026_2035.md` (Shortened OSF / Center for Open Science preregistration for the prospective 2026–2035 window).
