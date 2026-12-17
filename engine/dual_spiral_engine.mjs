/**
 * Dual-Spiral Verification-Dynamics Engine (ESM)
 *
 * Operationalizes Theories A, B, and C across real-world high-velocity domains:
 *  - Law 1: Verification Conservation Inequality  lambda_raw * tau_verify(N) <= C_verified * M_parallel
 *  - Law 2: Priority Dual-Track Triage + Kingman G/G/1 Variance Delay
 *  - Law 3: Hopfield (1974) / Barato-Seifert TUR Proofreading Error vs. Latency Frontier
 *  - Law 4: Perrow-Simon Modularity vs. Redundancy Cascade Risk
 *  - Law 5: Detection-Lag Scissors (apparent vs. true defect accumulation under audit delay)
 */

export const ENGINE_PROFILES = [
  {
    id: 'nvd_cyber',
    name: 'Cybersecurity & CVE Triage (NIST NVD + CISA KEV)',
    sector: 'Critical Infrastructure & AppSec',
    question: 'Can automated pre-triage & CNA upstream enrichment keep pace with +31.25%/yr vulnerability arrivals?',
    params: {
      startYear: 2026,
      horizonYears: 20,
      arrivalGrowthPct: 24.0,
      capacityGrowthPct: 8.5,
      initialLoadRatio: 2.54, // 108,094 arrivals / 42,553 verified in 2026
      proofreadSteps: 3,
      preverifyShare: 0.35,
      triageEnabled: true,
      criticalShare: 0.08,
      modularity: 0.62,
      buffers: 0.45,
      burstiness: 2.6,
      auditLagYears: 0.4,
      deltaMuKt: 2.0,
    },
  },
  {
    id: 'ai_epistemic',
    name: 'AI Corpus & Epistemic Auditing (arXiv / OpenAlex)',
    sector: 'Research Integrity & AI Training Loops',
    question: 'When does synthetic volume + 1–4 yr audit delay trigger silent error accumulation (Detection-Lag Scissors)?',
    params: {
      startYear: 2026,
      horizonYears: 20,
      arrivalGrowthPct: 22.6,
      capacityGrowthPct: 5.0,
      initialLoadRatio: 1.72,
      proofreadSteps: 2,
      preverifyShare: 0.22,
      triageEnabled: false,
      criticalShare: 0.12,
      modularity: 0.44,
      buffers: 0.35,
      burstiness: 3.1,
      auditLagYears: 3.0,
      deltaMuKt: 2.0,
    },
  },
  {
    id: 'dtcc_t0',
    name: 'Financial Clearing Upgrade (DTCC T+1 -> T+0 Real-Time)',
    sector: 'Payments, Securities & Systemic Risk',
    question: 'What minimum pre-trade affirmation % keeps CNS fails below 2% if settlement compresses to real-time T+0?',
    params: {
      startYear: 2026,
      horizonYears: 15,
      arrivalGrowthPct: 7.5,
      capacityGrowthPct: 7.0,
      initialLoadRatio: 1.05,
      proofreadSteps: 4,
      preverifyShare: 0.94,
      triageEnabled: true,
      criticalShare: 0.25,
      modularity: 0.84,
      buffers: 0.55,
      burstiness: 1.4,
      auditLagYears: 0.1,
      deltaMuKt: 2.5,
    },
  },
  {
    id: 'grid_queues',
    name: 'Clean Energy Grid Interconnection (LBNL Queued Up)',
    sector: 'Power Transmission & Permitting',
    question: 'Can standardized cluster-study batching clear 55-month grid waits without destabilizing grid stability?',
    params: {
      startYear: 2026,
      horizonYears: 20,
      arrivalGrowthPct: 14.5,
      capacityGrowthPct: 4.5,
      initialLoadRatio: 2.95,
      proofreadSteps: 5,
      preverifyShare: 0.28,
      triageEnabled: true,
      criticalShare: 0.18,
      modularity: 0.40,
      buffers: 0.72,
      burstiness: 2.4,
      auditLagYears: 2.5,
      deltaMuKt: 2.0,
    },
  },
  {
    id: 'leo_autonomy',
    name: 'LEO Space Traffic Autonomy (100k+ Satellites)',
    sector: 'Orbital Mechanics & Collision Avoidance',
    question: 'At >355k maneuvers/yr, what autonomous pre-verification depth prevents conjunction cascades?',
    params: {
      startYear: 2026,
      horizonYears: 20,
      arrivalGrowthPct: 19.0,
      capacityGrowthPct: 14.0,
      initialLoadRatio: 1.42,
      proofreadSteps: 4,
      preverifyShare: 0.82,
      triageEnabled: true,
      criticalShare: 0.15,
      modularity: 0.78,
      buffers: 0.40,
      burstiness: 2.1,
      auditLagYears: 0.2,
      deltaMuKt: 2.5,
    },
  },
  {
    id: 'clinical_triage',
    name: 'Hospital & Biosafety Surge Triage',
    sector: 'Public Health & Clinical Operations',
    question: 'How do surge burstiness and extra compliance layers interact in acute triage queues?',
    params: {
      startYear: 2026,
      horizonYears: 15,
      arrivalGrowthPct: 9.0,
      capacityGrowthPct: 4.0,
      initialLoadRatio: 1.35,
      proofreadSteps: 3,
      preverifyShare: 0.45,
      triageEnabled: true,
      criticalShare: 0.20,
      modularity: 0.58,
      buffers: 0.52,
      burstiness: 3.8,
      auditLagYears: 0.6,
      deltaMuKt: 2.0,
    },
  },
];

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export function normalizeEngineParams(raw = {}) {
  const base = ENGINE_PROFILES[0].params;
  const num = (key, fallback, min, max) => {
    const val = Number(raw[key]);
    return Number.isFinite(val) ? clamp(val, min, max) : fallback;
  };
  return {
    startYear: Math.round(num('startYear', base.startYear, 1950, 2040)),
    horizonYears: Math.round(num('horizonYears', base.horizonYears, 5, 40)),
    arrivalGrowthPct: num('arrivalGrowthPct', base.arrivalGrowthPct, -5, 60),
    capacityGrowthPct: num('capacityGrowthPct', base.capacityGrowthPct, -2, 50),
    initialLoadRatio: num('initialLoadRatio', base.initialLoadRatio, 0.2, 6.0),
    proofreadSteps: Math.round(num('proofreadSteps', base.proofreadSteps, 1, 6)),
    preverifyShare: num('preverifyShare', base.preverifyShare, 0, 0.98),
    triageEnabled: typeof raw.triageEnabled === 'boolean' ? raw.triageEnabled : base.triageEnabled,
    criticalShare: num('criticalShare', base.criticalShare, 0.02, 0.5),
    modularity: num('modularity', base.modularity, 0.05, 0.98),
    buffers: num('buffers', base.buffers, 0, 1.0),
    burstiness: num('burstiness', base.burstiness, 0.2, 6.0),
    auditLagYears: num('auditLagYears', base.auditLagYears, 0.05, 6.0),
    deltaMuKt: num('deltaMuKt', base.deltaMuKt, 0.5, 5.0),
  };
}

/**
 * Evaluate single-step Verification Conservation + Hopfield + Perrow + Kingman physics.
 */
export function evaluateInstantaneousState(p, rawLoadRatio) {
  const tauN = 1 + 0.65 * (p.proofreadSteps - 1);
  // Pre-verified upstream share reduces residual manual verification load
  const parallelFactor = 1 / Math.max(0.08, 1 - 0.86 * p.preverifyShare);
  const effectiveLoad = (rawLoadRatio * tauN) / parallelFactor;

  // Perrow-Simon coupling cascade risk: redundant buffers without modular decoupling amplify cascades
  const tightCoupling = clamp(1 - p.modularity, 0.02, 0.95);
  const redundancyInteraction = p.buffers * tightCoupling * 0.78;
  const cascadeRisk = clamp(
    0.10 +
      0.52 * tightCoupling * clamp(effectiveLoad / 1.8, 0.15, 1.4) +
      redundancyInteraction -
      0.16 * p.modularity,
    0.02,
    0.99
  );

  // Kingman VUT delay multiplier (saturates smoothly as effectiveLoad -> 1+)
  const utilCapped = Math.min(0.96, effectiveLoad);
  const kingmanIndex =
    (p.burstiness / 2) * (utilCapped / Math.max(0.04, 1 - utilCapped)) * (1 + 0.35 * tightCoupling);

  // Hopfield kinetic proofreading minimum error bound
  const deltaE = 2.5;
  const hopfieldFloorPct = Math.exp(-deltaE) * Math.exp(-0.65 * p.deltaMuKt * (p.proofreadSteps - 1)) * 100;
  // Error inflates under severe overload if teams cut corners or cascade hits
  const overloadPressure = Math.max(0, effectiveLoad - 1.0);
  const effectiveErrorPct = clamp(
    hopfieldFloorPct * (1 + 1.45 * overloadPressure + 1.2 * cascadeRisk) +
      (p.proofreadSteps === 1 ? 2.5 * overloadPressure : 0),
    0.0004,
    24.0
  );

  // Throughput & Backlog share (with optional dual-track critical express lane)
  const clearanceFraction = clamp(1 / Math.max(1, effectiveLoad), 0.05, 1.0);
  const backlogSharePct = clamp((1 - clearanceFraction) * 100, 0, 95);

  let criticalClearancePct = clearanceFraction * 100;
  let tailBacklogPct = backlogSharePct;
  if (p.triageEnabled && effectiveLoad > 1.0) {
    // Express lane prioritizes criticalShare first (bounded by criticalShare vs total capacity)
    const criticalCoverage = clamp((1.0 / Math.max(p.criticalShare * effectiveLoad, 0.01)) * 0.985, 0.15, 0.992);
    criticalClearancePct = criticalCoverage * 100;
    const remainingCap = Math.max(0, 1 - p.criticalShare * effectiveLoad * criticalCoverage);
    const tailDemand = Math.max(0.01, (1 - p.criticalShare) * effectiveLoad);
    const tailCleared = clamp(remainingCap / tailDemand, 0, 1);
    tailBacklogPct = clamp((1 - tailCleared) * 100, 0, 98);
  }

  let regime = 'Pre-Verified Equilibrium';
  let statusTone = 'nominal';
  if (p.proofreadSteps === 1 && effectiveLoad > 1.05) {
    regime = 'Error Collapse (Insufficient Proofreading)';
    statusTone = 'critical';
  } else if (cascadeRisk >= 0.68) {
    regime = 'Perrow Coupling Cascade';
    statusTone = 'critical';
  } else if (effectiveLoad > 1.85) {
    regime = p.triageEnabled ? 'Dual-Track Triage Saturation' : 'Queue Explosion & Attrition';
    statusTone = 'critical';
  } else if (effectiveLoad > 1.02) {
    regime = p.triageEnabled ? 'Dual-Track Express Bifurcation' : 'Backlog Drift';
    statusTone = 'warning';
  } else if (p.proofreadSteps === 1) {
    regime = 'Shallow Equilibrium (8.2% Error Floor)';
    statusTone = 'warning';
  }

  return {
    tauN: Number(tauN.toFixed(2)),
    parallelFactor: Number(parallelFactor.toFixed(2)),
    effectiveLoad: Number(effectiveLoad.toFixed(3)),
    kingmanIndex: Number(kingmanIndex.toFixed(2)),
    cascadeRisk: Number(cascadeRisk.toFixed(3)),
    hopfieldFloorPct: Number(hopfieldFloorPct.toFixed(4)),
    effectiveErrorPct: Number(effectiveErrorPct.toFixed(3)),
    backlogSharePct: Number(backlogSharePct.toFixed(1)),
    criticalClearancePct: Number(criticalClearancePct.toFixed(1)),
    tailBacklogPct: Number(tailBacklogPct.toFixed(1)),
    regime,
    statusTone,
  };
}

/**
 * Roll forward a multi-year scenario simulation (default 2026..2046) tracking
 * arrivals, verified throughput, unanalyzed backlog %, true vs. apparent (lagged) defects.
 */
export function runTrajectorySimulation(rawParams = {}) {
  const p = normalizeEngineParams(rawParams);
  const timeline = [];
  let arrivalsIndex = 100 * p.initialLoadRatio;
  let capacityIndex = 100;
  let cumulativeBacklogIndex = 0;

  let firstSaturationYear = null;
  let firstOverloadYear = null;
  let firstCascadeYear = null;

  const arrivalMult = 1 + p.arrivalGrowthPct / 100;
  const capacityMult = 1 + p.capacityGrowthPct / 100;

  for (let i = 0; i <= p.horizonYears; i += 1) {
    const year = p.startYear + i;
    const rawRatio = arrivalsIndex / Math.max(1, capacityIndex);
    const inst = evaluateInstantaneousState(p, rawRatio);

    const verifiedIndex = arrivalsIndex * (1 - inst.backlogSharePct / 100);
    const annualUnverified = Math.max(0, arrivalsIndex - verifiedIndex);
    cumulativeBacklogIndex = cumulativeBacklogIndex * 0.85 + annualUnverified;

    // Detection-lag scissors: audited visibility lags by auditLagYears and is diluted by denominator surge
    const lagSteps = Math.max(0, Math.round(p.auditLagYears));
    const laggedOrigin = i >= lagSteps && timeline[i - lagSteps] ? timeline[i - lagSteps] : null;
    const denominatorExpansion = Math.pow(arrivalMult, Math.min(i, lagSteps));
    const apparentErrorPct = laggedOrigin
      ? Number(clamp(laggedOrigin.effectiveErrorPct / Math.max(1, denominatorExpansion), 0.0001, 24).toFixed(3))
      : Number(clamp(inst.effectiveErrorPct / Math.max(1, denominatorExpansion * 0.85), 0.0001, 24).toFixed(3));

    const blindspotRatio =
      inst.effectiveErrorPct > 0 ? Number((inst.effectiveErrorPct / Math.max(0.0001, apparentErrorPct)).toFixed(2)) : 1;

    if (firstSaturationYear === null && inst.effectiveLoad > 1.02) {
      firstSaturationYear = year;
    }
    if (firstOverloadYear === null && inst.backlogSharePct >= 50) {
      firstOverloadYear = year;
    }
    if (firstCascadeYear === null && inst.cascadeRisk >= 0.68) {
      firstCascadeYear = year;
    }

    timeline.push({
      year,
      arrivalsIndex: Number(arrivalsIndex.toFixed(1)),
      verifiedIndex: Number(verifiedIndex.toFixed(1)),
      cumulativeBacklogIndex: Number(cumulativeBacklogIndex.toFixed(1)),
      rawRatio: Number(rawRatio.toFixed(2)),
      effectiveLoad: inst.effectiveLoad,
      backlogSharePct: inst.backlogSharePct,
      criticalClearancePct: inst.criticalClearancePct,
      tailBacklogPct: inst.tailBacklogPct,
      cascadeRisk: inst.cascadeRisk,
      effectiveErrorPct: inst.effectiveErrorPct,
      apparentErrorPct,
      blindspotRatio,
      regime: inst.regime,
      statusTone: inst.statusTone,
    });

    arrivalsIndex *= arrivalMult;
    capacityIndex *= capacityMult;
  }

  const endState = timeline[timeline.length - 1];
  const intervention = computeMinimumIntervention(p);

  return {
    params: p,
    timeline,
    summary: {
      startState: timeline[0],
      endState,
      firstSaturationYear,
      firstOverloadYear,
      firstCascadeYear,
      verdictHeadline:
        endState.backlogSharePct < 10 && endState.cascadeRisk < 0.68
          ? `Equilibrated through ${endState.year} (${endState.backlogSharePct}% backlog)`
          : `${endState.regime} by ${firstOverloadYear || firstSaturationYear || endState.year}`,
    },
    intervention,
  };
}

/**
 * 8x8 Phase-Space Sweep across Arrival Growth (0..42%/yr) x Pre-Verification (0..96%)
 */
export function runPhaseSpaceSweep(rawParams = {}) {
  const p = normalizeEngineParams(rawParams);
  const growthSteps = [0, 5, 10, 15, 20, 25, 32, 40];
  const preverifySteps = [0.0, 0.15, 0.30, 0.45, 0.60, 0.75, 0.88, 0.96];
  const cells = [];

  for (const preverify of preverifySteps) {
    for (const growth of growthSteps) {
      const sim = runTrajectorySimulation({
        ...p,
        arrivalGrowthPct: growth,
        preverifyShare: preverify,
        horizonYears: Math.min(10, p.horizonYears),
      });
      const end = sim.summary.endState;
      cells.push({
        arrivalGrowthPct: growth,
        preverifyShare: preverify,
        effectiveLoad: end.effectiveLoad,
        backlogSharePct: end.backlogSharePct,
        cascadeRisk: end.cascadeRisk,
        effectiveErrorPct: end.effectiveErrorPct,
        statusTone: end.statusTone,
        regime: end.regime,
      });
    }
  }

  return {
    growthSteps,
    preverifySteps,
    cells,
  };
}

/**
 * Pareto Optimizer: Find minimum upstream Pre-Verification & Modularity adjustments
 * so backlog < 10%, cascade risk < 0.55, and error < 1.0% across the target horizon.
 */
export function computeMinimumIntervention(rawParams = {}) {
  const p = normalizeEngineParams(rawParams);
  const baseSim = (() => {
    const arrFinal = 100 * p.initialLoadRatio * Math.pow(1 + p.arrivalGrowthPct / 100, p.horizonYears);
    const capFinal = 100 * Math.pow(1 + p.capacityGrowthPct / 100, p.horizonYears);
    return evaluateInstantaneousState(p, arrFinal / Math.max(1, capFinal));
  })();

  if (baseSim.backlogSharePct < 10 && baseSim.cascadeRisk < 0.55 && baseSim.effectiveErrorPct < 1.0) {
    return {
      alreadyBounded: true,
      recommendedPreverifyShare: p.preverifyShare,
      recommendedModularity: p.modularity,
      recommendedProofreadSteps: p.proofreadSteps,
      recommendedCapacityBoostPct: 0,
      projectedEndBacklogPct: baseSim.backlogSharePct,
      projectedEndCascadeRisk: baseSim.cascadeRisk,
      note: 'Current architecture already satisfies the Verification Conservation inequality across the horizon.',
    };
  }

  let best = null;
  for (let pre = p.preverifyShare; pre <= 0.98; pre += 0.04) {
    for (let mod = p.modularity; mod <= 0.95; mod += 0.1) {
      for (const steps of [Math.max(2, p.proofreadSteps), 3, 4]) {
        const arrFinal = 100 * p.initialLoadRatio * Math.pow(1 + p.arrivalGrowthPct / 100, p.horizonYears);
        const capFinal = 100 * Math.pow(1 + p.capacityGrowthPct / 100, p.horizonYears);
        const testP = { ...p, preverifyShare: clamp(pre, 0, 0.98), modularity: clamp(mod, 0.05, 0.98), proofreadSteps: steps };
        const st = evaluateInstantaneousState(testP, arrFinal / Math.max(1, capFinal));
        if (st.backlogSharePct <= 10 && st.cascadeRisk < 0.55 && st.effectiveErrorPct <= 1.0) {
          const effort = (pre - p.preverifyShare) * 2 + (mod - p.modularity) + Math.abs(steps - p.proofreadSteps) * 0.25;
          if (!best || effort < best.effort) {
            best = {
              effort,
              alreadyBounded: false,
              recommendedPreverifyShare: Number(clamp(pre, 0, 0.98).toFixed(2)),
              recommendedModularity: Number(clamp(mod, 0.05, 0.98).toFixed(2)),
              recommendedProofreadSteps: steps,
              recommendedCapacityBoostPct: 0,
              projectedEndBacklogPct: st.backlogSharePct,
              projectedEndCascadeRisk: st.cascadeRisk,
              note: `Raise upstream pre-verification to ${(clamp(pre, 0, 0.98) * 100).toFixed(0)}% and modularity to ${clamp(mod, 0.05, 0.98).toFixed(2)} (with N=${steps}) to stabilize backlog <= 10%.`,
            };
          }
        }
      }
    }
  }

  if (best) return best;

  // When raw arrival CAGR vastly outstrips capacity CAGR over 20 years, compute required capacity growth rate parity
  const neededCapGrowth = Math.max(p.capacityGrowthPct, p.arrivalGrowthPct - 3.0);
  const arrFinal = 100 * p.initialLoadRatio * Math.pow(1 + p.arrivalGrowthPct / 100, p.horizonYears);
  const capFinal = 100 * Math.pow(1 + neededCapGrowth / 100, p.horizonYears);
  const testP = { ...p, preverifyShare: 0.94, modularity: Math.max(0.80, p.modularity), proofreadSteps: 3 };
  const st = evaluateInstantaneousState(testP, arrFinal / Math.max(1, capFinal));

  return {
    alreadyBounded: false,
    recommendedPreverifyShare: 0.94,
    recommendedModularity: Number(testP.modularity.toFixed(2)),
    recommendedProofreadSteps: 3,
    recommendedCapacityBoostPct: Number((neededCapGrowth - p.capacityGrowthPct).toFixed(1)),
    projectedEndBacklogPct: st.backlogSharePct,
    projectedEndCascadeRisk: st.cascadeRisk,
    note: `Extreme substrate growth (+${p.arrivalGrowthPct}%/yr) cannot be solved by triage alone: combine 94% upstream pre-verification with +${(neededCapGrowth - p.capacityGrowthPct).toFixed(1)}%/yr verification capacity scaling.`,
  };
}

// Optional CLI entrypoint: `node engine/dual_spiral_engine.mjs [profileId]`
if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = process.argv[2];
  const targets = arg
    ? ENGINE_PROFILES.filter((pr) => pr.id === arg)
    : ENGINE_PROFILES;
  for (const prof of targets) {
    const res = runTrajectorySimulation(prof.params);
    console.log(
      `${prof.id.padEnd(15)} | end=${res.summary.endState.year} | backlog=${res.summary.endState.backlogSharePct}% | regime=${res.summary.endState.regime} | save=${res.intervention.note}`
    );
  }
}
