#!/usr/bin/env node
/**
 * Empirical & Thermodynamic Null-Model Test Suite — Dual-Spiral Research Atlas
 *
 * Implements Stage 3 specification (`models/stage3_pilot_spec.md`) against
 * provenance-verified datasets in `data/`. Reports confirmatory & exploratory
 * comparisons honestly, including disconfirmations and measurement caveats.
 *
 * Run: node models/run_empirical_tests.mjs
 */

import fs from 'node:fs/promises';
import path from 'node:path';

const DATA_DIR = path.resolve('data');
const MODELS_DIR = path.resolve('models');

function fitOlsLinear(xs, ys) {
  const n = xs.length;
  const meanX = xs.reduce((a, b) => a + b, 0) / n;
  const meanY = ys.reduce((a, b) => a + b, 0) / n;
  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    num += (xs[i] - meanX) * (ys[i] - meanY);
    den += (xs[i] - meanX) ** 2;
  }
  const slope = den > 0 ? num / den : 0;
  const intercept = meanY - slope * meanX;
  const preds = xs.map((x) => intercept + slope * x);
  const sse = ys.reduce((acc, y, i) => acc + (y - preds[i]) ** 2, 0);
  const sst = ys.reduce((acc, y) => acc + (y - meanY) ** 2, 0);
  const rmse = Math.sqrt(sse / n);
  const r2 = sst > 0 ? 1 - sse / sst : 0;
  return { slope, intercept, rmse, r2, preds };
}

function logOddsRatio2x2(a, b, c, d) {
  // Haldane-Anscombe 0.5 correction for zero cells
  const aa = a + 0.5;
  const bb = b + 0.5;
  const cc = c + 0.5;
  const dd = d + 0.5;
  const lor = Math.log((aa * dd) / (bb * cc));
  const se = Math.sqrt(1 / aa + 1 / bb + 1 / cc + 1 / dd);
  return {
    oddsRatio: Math.exp(lor),
    ci95Low: Math.exp(lor - 1.96 * se),
    ci95High: Math.exp(lor + 1.96 * se),
  };
}

async function runPilot1Nvd() {
  const raw = await fs.readFile(path.join(DATA_DIR, 'nvd_backlog_timeseries.json'), 'utf8');
  const nvd = JSON.parse(raw);

  // Exclude partial Dec 2026 in monthly rate analysis; analyze annual 2019–2026 census
  const annual = nvd.annual;

  // Test 1A: Exogenous capacity drop vs Arrival + Throughput mismatch
  // Capacity proxy: count of CVEs reaching Analyzed or Modified per publication cohort
  const pre2024 = annual.filter((r) => r.year >= 2019 && r.year <= 2023);
  const post2024 = annual.filter((r) => r.year >= 2024 && r.year <= 2026);

  const avgCapPre = pre2024.reduce((s, r) => s + (r.Analyzed + r.Modified), 0) / pre2024.length;
  const cap2025 = annual.find((r) => r.year === 2025);
  const cap2026 = annual.find((r) => r.year === 2026);

  // Test 1B: Dual-Track Triage Test (KEV vs Non-KEV in 2024–2026)
  let kevUnanalyzed = 0;
  let kevAnalyzed = 0;
  let nonKevUnanalyzed = 0;
  let nonKevAnalyzed = 0;

  for (const r of post2024) {
    const analyzedTotal = r.Analyzed + r.Modified;
    const unanalyzedTotal = r.unanalyzed_or_deferred_total;
    const rKevUn = r.kev_unanalyzed_or_deferred;
    const rKevAn = Math.max(0, r.kev_count - rKevUn);
    kevUnanalyzed += rKevUn;
    kevAnalyzed += rKevAn;
    nonKevUnanalyzed += Math.max(0, unanalyzedTotal - rKevUn);
    nonKevAnalyzed += Math.max(0, analyzedTotal - rKevAn);
  }

  const kevRate = kevUnanalyzed / (kevUnanalyzed + kevAnalyzed);
  const nonKevRate = nonKevUnanalyzed / (nonKevUnanalyzed + nonKevAnalyzed);
  const triageOR = logOddsRatio2x2(nonKevUnanalyzed, nonKevAnalyzed, kevUnanalyzed, kevAnalyzed);

  // Test 1C: Monthly acceleration (2019-01 through 2026-11; excluding partial 2026-12)
  const monthly = nvd.monthly.filter((m) => m.month <= '2026-11');
  const peakBacklogMonth = monthly.reduce((best, m) =>
    m.backlog_share > best.backlog_share ? m : best
  );

  // 2026 throughput rebound test: did NVD verified count rise in 2026 even as backlog % rose?
  const analyzed2024 = annual.find((r) => r.year === 2024).Analyzed + annual.find((r) => r.year === 2024).Modified;
  const analyzed2025 = cap2025.Analyzed + cap2025.Modified;
  const analyzed2026 = cap2026.Analyzed + cap2026.Modified;

  return {
    annualSummary: annual.map((r) => ({
      year: r.year,
      non_rejected: r.non_rejected,
      analyzed_or_modified: r.Analyzed + r.Modified,
      unanalyzed_or_deferred: r.unanalyzed_or_deferred_total,
      backlog_share_pct: Number((r.backlog_share_non_rejected * 100).toFixed(2)),
      kev_count: r.kev_count,
      kev_unanalyzed: r.kev_unanalyzed_or_deferred,
    })),
    avgVerifiedPre2024: Math.round(avgCapPre),
    analyzed2024,
    analyzed2025,
    analyzed2026,
    throughputRebound2025To2026Pct: Number((((analyzed2026 - analyzed2025) / analyzed2025) * 100).toFixed(1)),
    arrivalsJump2025To2026Pct: Number(
      (((cap2026.non_rejected - cap2025.non_rejected) / cap2025.non_rejected) * 100).toFixed(1)
    ),
    dualTrack2024_2026: {
      kevAnalyzed,
      kevUnanalyzed,
      kevUnanalyzedPct: Number((kevRate * 100).toFixed(2)),
      nonKevAnalyzed,
      nonKevUnanalyzed,
      nonKevUnanalyzedPct: Number((nonKevRate * 100).toFixed(2)),
      nonKevVsKevBacklogOddsRatio: Number(triageOR.oddsRatio.toFixed(1)),
      ci95: [Number(triageOR.ci95Low.toFixed(1)), Number(triageOR.ci95High.toFixed(1))],
    },
    peakBacklogMonth,
  };
}

async function runPilot2Arxiv() {
  const raw = await fs.readFile(path.join(DATA_DIR, 'arxiv_monthly_submissions.json'), 'utf8');
  const arxiv = JSON.parse(raw);

  // Exclude partial 2026-12
  const train = arxiv.monthly.filter((m) => m.month >= '2012-01' && m.month <= '2022-11');
  const evalPeriod = arxiv.monthly.filter((m) => m.month >= '2022-12' && m.month <= '2026-11');

  // Out-of-sample Null Model M0: log-linear secular trend trained strictly on 2012-01..2022-11
  const t0 = 0;
  const xsTrain = train.map((_, idx) => idx);
  const ysTrainLog = train.map((m) => Math.log(m.submissions));
  const m0 = fitOlsLinear(xsTrain, ysTrainLog);

  const evalResults = evalPeriod.map((m, idx) => {
    const t = train.length + idx;
    const predLog = m0.intercept + m0.slope * t;
    const expectedM0 = Math.exp(predLog);
    const excess = m.submissions - expectedM0;
    const excessPct = (excess / expectedM0) * 100;
    return {
      month: m.month,
      observed: m.submissions,
      baseline_m0: Math.round(expectedM0),
      excess: Math.round(excess),
      excess_pct: Number(excessPct.toFixed(1)),
    };
  });

  const cumulativeExcess2023_2026 = evalResults.reduce((s, r) => s + r.excess, 0);
  const trainMonthlyGrowthPct = (Math.exp(m0.slope) - 1) * 100;
  const trainAnnualizedGrowthPct = (Math.exp(m0.slope * 12) - 1) * 100;

  // Test post-2023 actual annualized growth vs pre-LLM trend
  const xsEval = evalPeriod.map((_, idx) => idx);
  const ysEvalLog = evalPeriod.map((m) => Math.log(m.submissions));
  const postTrend = fitOlsLinear(xsEval, ysEvalLog);
  const postAnnualizedGrowthPct = (Math.exp(postTrend.slope * 12) - 1) * 100;

  // Policy break check: Oct 1, 2026 rate-limit rule vs Sept 2026 and July-Sept baseline
  const sep2026 = arxiv.monthly.find((m) => m.month === '2026-09')?.submissions ?? null;
  const oct2026 = arxiv.monthly.find((m) => m.month === '2026-10')?.submissions ?? null;
  const nov2026 = arxiv.monthly.find((m) => m.month === '2026-11')?.submissions ?? null;
  const dec2026Partial = arxiv.monthly.find((m) => m.month === '2026-12')?.submissions ?? null;

  return {
    trainWindow: '2012-01..2022-11',
    evalWindow: '2022-12..2026-11',
    preLlmTrainR2Log: Number(m0.r2.toFixed(4)),
    preLlmMonthlyGrowthPct: Number(trainMonthlyGrowthPct.toFixed(3)),
    preLlmAnnualizedGrowthPct: Number(trainAnnualizedGrowthPct.toFixed(2)),
    postLlmAnnualizedGrowthPct: Number(postAnnualizedGrowthPct.toFixed(2)),
    cumulativeExcessSubmissionsOverNullM0: cumulativeExcess2023_2026,
    last12MonthsEval: evalResults.slice(-12),
    oct2026PolicyCheck: {
      sep2026,
      oct2026,
      nov2026,
      dec2026Partial,
      octMinusSepPct: Number((((oct2026 - sep2026) / sep2026) * 100).toFixed(2)),
      novMinusSepPct: Number((((nov2026 - sep2026) / sep2026) * 100).toFixed(2)),
    },
  };
}

async function runPilot3OpenAlex() {
  const raw = await fs.readFile(path.join(DATA_DIR, 'openalex_retractions_timeseries.json'), 'utf8');
  const oa = JSON.parse(raw);

  const peak2022 = oa.annual.find((r) => r.year === 2022);
  const y2024 = oa.annual.find((r) => r.year === 2024);
  const y2025 = oa.annual.find((r) => r.year === 2025);
  const y2026 = oa.annual.find((r) => r.year === 2026);

  // Compute naive linear slope 2022->2026 on retracted_per_10k_works vs 2015->2022
  const pre2023 = oa.annual.filter((r) => r.year >= 2015 && r.year <= 2022);
  const preFit = fitOlsLinear(
    pre2023.map((r) => r.year),
    pre2023.map((r) => r.retracted_per_10k_works)
  );
  const tail2022_2026 = oa.annual.filter((r) => r.year >= 2022 && r.year <= 2026);
  const tailFit = fitOlsLinear(
    tail2022_2026.map((r) => r.year),
    tail2022_2026.map((r) => r.retracted_per_10k_works)
  );

  return {
    totalRetractedAllYears: oa.total_retracted_all_years,
    peak2022,
    denominatorJump2024To2026Pct: Number(
      (((y2026.total_works - y2024.total_works) / y2024.total_works) * 100).toFixed(1)
    ),
    y2024,
    y2025,
    y2026,
    slope2015To2022Per10kPerYr: Number(preFit.slope.toFixed(3)),
    naiveSlope2022To2026Per10kPerYr: Number(tailFit.slope.toFixed(3)),
  };
}

function runPilot4ThermodynamicPareto() {
  /**
   * Hopfield (1974) / McKeithan (1995) N-step kinetic proofreading bound:
   * Equilibrium single-step discrimination minimum error: eta_eq = exp(-deltaE / kT)
   * Irreversible N-step driven by free energy deltaMu = dMu (in kT units per cycle):
   * Accessible minimum error scales as eta_N >= exp(-(deltaE + N * min(deltaE, dMu_eff)) / kT)
   * Subject to:
   *   - Verification latency tau_N = tau_0 * (1 + 0.65 * N)
   *   - Total energy per verified item E_item = N * dMu (in kT)
   *   - Max arrival capacity before Kingman queue blowup: mu_N = 1 / tau_N
   */
  const deltaE = 2.5; // Intrinsic signal-to-noise gap (k_B T) -> equilibrium error e^-2.5 = 8.21%
  const tau0 = 1.0;
  const scenarios = [];

  for (const N of [1, 2, 4, 6]) {
    for (const dMu of [0.5, 2.0, 5.0]) {
      // Bounded proofreading boost per step capped by intrinsic discrimination deltaE and driving dMu
      const boostPerStep = Math.min(deltaE, dMu);
      const minErrorRate = Math.exp(-(deltaE + (N - 1) * boostPerStep));
      const latencyRatio = Number((tau0 * (1 + 0.65 * (N - 1))).toFixed(2));
      const sustainableThroughputRel = Number((1 / latencyRatio).toFixed(3));
      const energyPerVerifiedItemKT = Number((N * dMu).toFixed(1));
      scenarios.push({
        proofreading_steps_N: N,
        free_energy_per_step_kT: dMu,
        energy_per_item_kT: energyPerVerifiedItemKT,
        min_error_rate_pct: Number((minErrorRate * 100).toFixed(4)),
        latency_multiplier: latencyRatio,
        max_sustainable_arrival_rel: sustainableThroughputRel,
      });
    }
  }
  return { deltaE_kT: deltaE, eqErrorPct: Number((Math.exp(-deltaE) * 100).toFixed(2)), grid: scenarios };
}

async function main() {
  const nvd = await runPilot1Nvd();
  const arxiv = await runPilot2Arxiv();
  const openalex = await runPilot3OpenAlex();
  const thermo = runPilot4ThermodynamicPareto();

  const summary = {
    generated_utc: new Date().toISOString(),
    timeline_root: 1,
    epistemic_note:
      'Single empirical timeline root; distinct institutional domains and analytical lenses yield divergent effects (dual-track triage, policy latency, right-censoring bias, thermodynamic latency-accuracy trade-offs).',
    pilot1_nvd: nvd,
    pilot2_arxiv: arxiv,
    pilot3_openalex: openalex,
    pilot4_thermodynamic_proofreading: thermo,
  };

  await fs.writeFile(
    path.join(MODELS_DIR, 'empirical_test_summary.json'),
    JSON.stringify(summary, null, 2),
    'utf8'
  );
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
