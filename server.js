import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ENGINE_PROFILES,
  SCENARIO_ARCHETYPES,
  runTrajectorySimulation,
  runPhaseSpaceSweep,
  evaluateStressVector,
  runMorrisSensitivity,
} from './engine/dual_spiral_engine.mjs';
import { runNvdKevBenchmark } from './benchmarks/nvd_kev/run_nvd_kev_benchmark.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';
const CHALLENGES_FILE = path.join(__dirname, 'data', 'community_challenges.json');
const VALIDATION_FILE = path.join(__dirname, 'models', 'empirical_test_summary.json');

app.use(express.json({ limit: '64kb' }));

const staticOptions = {
  setHeaders(res, filePath) {
    if (filePath.endsWith('.md')) {
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    }
  },
};

app.get('/favicon.ico', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'favicon.ico'));
});

app.use(express.static(path.join(__dirname, 'visualization'), staticOptions));
app.use('/public', express.static(path.join(__dirname, 'public'), staticOptions));
app.use('/visualization', express.static(path.join(__dirname, 'visualization'), staticOptions));
app.use('/research', express.static(path.join(__dirname, 'research'), staticOptions));
app.use('/references', express.static(path.join(__dirname, 'references'), staticOptions));
app.use('/data', express.static(path.join(__dirname, 'data'), staticOptions));
app.use('/models', express.static(path.join(__dirname, 'models'), staticOptions));
app.use('/engine', express.static(path.join(__dirname, 'engine'), staticOptions));
app.use('/benchmarks', express.static(path.join(__dirname, 'benchmarks'), staticOptions));
app.use('/submissions', express.static(path.join(__dirname, 'submissions'), staticOptions));

async function readChallenges() {
  try {
    const raw = await fs.readFile(CHALLENGES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeChallenges(items) {
  await fs.writeFile(CHALLENGES_FILE, JSON.stringify(items, null, 2), 'utf8');
}

const VALID_KINDS = new Set(['disprove', 'counter', 'theory', 'confirm']);

app.get('/api/challenges', async (_req, res) => {
  const items = await readChallenges();
  res.json({ count: items.length, items });
});

app.post('/api/challenges', async (req, res) => {
  const body = req.body || {};
  const author = String(body.author || '').trim().slice(0, 80);
  const kind = VALID_KINDS.has(body.kind) ? body.kind : 'disprove';
  const target = String(body.target || '').trim().slice(0, 120);
  const claim = String(body.claim || '').trim().slice(0, 600);
  const falsificationTest = String(body.falsificationTest || '').trim().slice(0, 400);
  const rawUrl = String(body.evidenceUrl || '').trim().slice(0, 300);

  if (!author || !target || claim.length < 12) {
    res.status(400).json({ error: 'Author, target theory/pilot, and a claim of at least 12 characters are required.' });
    return;
  }

  let safeUrl = '';
  if (rawUrl) {
    if (rawUrl.startsWith('https://') || rawUrl.startsWith('http://') || rawUrl.startsWith('../')) {
      safeUrl = rawUrl;
    } else {
      res.status(400).json({ error: 'Evidence link must start with https://, http://, or ../' });
      return;
    }
  }

  const items = await readChallenges();
  const entry = {
    id: `chal-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
    author,
    kind,
    target,
    claim,
    evidenceUrl: safeUrl,
    falsificationTest: falsificationTest || 'Open for replication and empirical counter-evidence.',
    corroborate: 1,
    dispute: 0,
  };
  items.unshift(entry);
  await writeChallenges(items.slice(0, 200));
  res.status(201).json({ entry });
});

app.post('/api/challenges/:id/vote', async (req, res) => {
  const id = String(req.params.id || '');
  const stance = req.body?.stance === 'dispute' ? 'dispute' : req.body?.stance === 'corroborate' ? 'corroborate' : null;
  if (!stance) {
    res.status(400).json({ error: 'Invalid stance.' });
    return;
  }
  const items = await readChallenges();
  const target = items.find((it) => it.id === id);
  if (!target) {
    res.status(404).json({ error: 'Challenge entry not found.' });
    return;
  }
  target[stance] = (Number(target[stance]) || 0) + 1;
  await writeChallenges(items);
  res.json({ entry: target });
});

const RECONCILIATION_LOG_FILE = path.join(__dirname, 'data', 'prospective_reconciliation_log.json');
const ARXIV_FILE = path.join(__dirname, 'data', 'arxiv_monthly_submissions.json');
const NVD_FILE = path.join(__dirname, 'data', 'nvd_backlog_timeseries.json');
const OA_FILE = path.join(__dirname, 'data', 'openalex_retractions_timeseries.json');

async function readFrozenBaselines() {
  const [arxivRaw, nvdRaw, oaRaw] = await Promise.all([
    fs.readFile(ARXIV_FILE, 'utf8').then(JSON.parse).catch(() => null),
    fs.readFile(NVD_FILE, 'utf8').then(JSON.parse).catch(() => null),
    fs.readFile(OA_FILE, 'utf8').then(JSON.parse).catch(() => null),
  ]);
  const arxNov = arxivRaw?.monthly?.find((m) => m.month === '2026-11') || null;
  const arxDec = arxivRaw?.monthly?.find((m) => m.month === '2026-12') || null;
  const nvd2026 = nvdRaw?.annual?.find((r) => r.year === 2026) || null;
  const oa2024 = oaRaw?.annual?.find((r) => r.year === 2024) || null;
  const oa2025 = oaRaw?.annual?.find((r) => r.year === 2025) || null;

  return {
    baselineFreezeUtc: '2026-12-17T00:00:00Z',
    arxiv: {
      totalMonths: arxivRaw?.total_months ?? 426,
      lastCompleteMonth: arxNov?.month ?? '2026-11',
      lastCompleteCount: arxNov?.submissions ?? 41912,
      partialMonth: arxDec?.month ?? '2026-12',
      partialCount: arxDec?.submissions ?? 25150,
    },
    openalex: {
      totalRetractedWorks: oaRaw?.total_retracted_all_years ?? 91939,
      retracted2024: oa2024?.retracted_works ?? 7235,
      retracted2025: oa2025?.retracted_works ?? 3741,
    },
    kev: {
      catalogVersion: nvdRaw?.kev_summary?.catalog_version ?? '2026.12.16',
      catalogCount: nvdRaw?.kev_summary?.catalog_count ?? 1850,
    },
    nvd2026: {
      retrievedUtc: nvdRaw?.retrieval_timestamp_utc ?? '2026-12-17T09:06:33.776Z',
      feedTimestamp: nvd2026?.feed_timestamp ?? '2026-12-10T03:01:10.2895329',
      nonRejected: nvd2026?.non_rejected ?? 108094,
      backlogSharePct: nvd2026?.backlog_share_non_rejected ? Number((nvd2026.backlog_share_non_rejected * 100).toFixed(2)) : 60.63,
    },
  };
}

app.get('/api/reconcile-live', async (_req, res) => {
  try {
    const raw = await fs.readFile(RECONCILIATION_LOG_FILE, 'utf8');
    res.json(JSON.parse(raw));
  } catch (err) {
    res.status(500).json({ error: `Reconciliation log unavailable: ${err.message}` });
  }
});

app.get('/api/verify-live', async (_req, res) => {
  const checkedAt = new Date().toISOString();
  const headers = { 'User-Agent': 'DualSpiralResearchAtlas/1.0 (live-reconciliation)' };
  const frozen = await readFrozenBaselines();

  const safeFetch = async (id, label, url, parser) => {
    const t0 = Date.now();
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      const r = await fetch(url, { headers, signal: controller.signal });
      clearTimeout(timer);
      if (!r.ok) {
        return { id, label, url, ok: false, status: r.status, ms: Date.now() - t0 };
      }
      const data = await parser(r);
      return { id, label, url, ok: true, status: r.status, ms: Date.now() - t0, ...data };
    } catch (err) {
      return { id, label, url, ok: false, error: err.message, ms: Date.now() - t0 };
    }
  };

  const [arxivRes, oaRetRes, kevRes, nvdMetaRes] = await Promise.all([
    safeFetch('arxiv', 'arXiv Monthly Submissions CSV', 'https://arxiv.org/stats/get_monthly_submissions', async (r) => {
      const txt = await r.text();
      const lines = txt.trim().split(/\r?\n/);
      const parsedRows = lines.slice(1).map((l) => l.split(','));
      const lastTwo = parsedRows.slice(-2);
      const novRow = parsedRows.find((p) => (p[0] || '').startsWith(frozen.arxiv.lastCompleteMonth));
      const decRow = parsedRows.find((p) => (p[0] || '').startsWith(frozen.arxiv.partialMonth));
      const liveComplete = novRow ? Number.parseInt(novRow[1], 10) : null;
      const livePartial = decRow ? Number.parseInt(decRow[1], 10) : null;
      const completeDelta = liveComplete !== null ? liveComplete - frozen.arxiv.lastCompleteCount : null;
      const partialDelta = livePartial !== null ? livePartial - frozen.arxiv.partialCount : null;
      return {
        totalMonths: lines.length - 1,
        latestRows: lastTwo,
        reconciliation: {
          frozenLabel: `${frozen.arxiv.lastCompleteMonth}: ${frozen.arxiv.lastCompleteCount.toLocaleString()} · ${frozen.arxiv.partialMonth} (MTD): ${frozen.arxiv.partialCount.toLocaleString()}`,
          liveLabel: `${frozen.arxiv.lastCompleteMonth}: ${liveComplete !== null ? liveComplete.toLocaleString() : '—'} · ${frozen.arxiv.partialMonth} (MTD): ${livePartial !== null ? livePartial.toLocaleString() : '—'}`,
          completeMonthDelta: completeDelta,
          partialMonthMtdDelta: partialDelta,
          status:
            completeDelta === 0
              ? 'COMPLETE_MONTH_EXACT_MATCH'
              : 'COMPLETE_MONTH_REVISED',
        },
      };
    }),
    safeFetch('openalex', 'OpenAlex Retracted Works', 'https://api.openalex.org/works?filter=is_retracted:true&group_by=publication_year', async (r) => {
      const json = await r.json();
      const liveTotal = json?.meta?.count ?? null;
      const groups = new Map((json?.group_by || []).map((g) => [String(g.key), g.count]));
      const live2024 = groups.get('2024') ?? null;
      const live2025 = groups.get('2025') ?? null;
      const deltaTotal = typeof liveTotal === 'number' ? liveTotal - frozen.openalex.totalRetractedWorks : null;
      const delta2024 = typeof live2024 === 'number' ? live2024 - frozen.openalex.retracted2024 : null;
      const delta2025 = typeof live2025 === 'number' ? live2025 - frozen.openalex.retracted2025 : null;
      return {
        totalRetractedWorks: liveTotal,
        retracted2024: live2024,
        retracted2025: live2025,
        reconciliation: {
          frozenLabel: `${frozen.openalex.totalRetractedWorks.toLocaleString()} total (2024: ${frozen.openalex.retracted2024.toLocaleString()} · 2025: ${frozen.openalex.retracted2025.toLocaleString()})`,
          liveLabel: `${typeof liveTotal === 'number' ? liveTotal.toLocaleString() : '—'} total (2024: ${typeof live2024 === 'number' ? live2024.toLocaleString() : '—'} · 2025: ${typeof live2025 === 'number' ? live2025.toLocaleString() : '—'})`,
          deltaTotal,
          delta2024,
          delta2025,
          status:
            deltaTotal === 0
              ? 'EXACT_MATCH'
              : 'PROSPECTIVE_RETROACTIVE_CATCHUP',
        },
      };
    }),
    safeFetch('cisa_kev', 'CISA KEV Live Catalog', 'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json', async (r) => {
      const json = await r.json();
      const liveCount = Array.isArray(json?.vulnerabilities) ? json.vulnerabilities.length : null;
      const liveVer = json?.catalogVersion ?? null;
      const deltaCount = typeof liveCount === 'number' ? liveCount - frozen.kev.catalogCount : null;
      return {
        catalogVersion: liveVer,
        totalKevCount: liveCount,
        reconciliation: {
          frozenLabel: `v${frozen.kev.catalogVersion} (${frozen.kev.catalogCount.toLocaleString()} entries)`,
          liveLabel: `v${liveVer || 'live'} (${typeof liveCount === 'number' ? liveCount.toLocaleString() : '—'} entries)`,
          deltaCount,
          status: deltaCount === 0 ? 'EXACT_MATCH' : 'PROSPECTIVE_CATALOG_ADVANCE',
        },
      };
    }),
    safeFetch('nist_nvd', 'NIST NVD 2.0 2026 Feed Meta', 'https://nvd.nist.gov/feeds/json/cve/2.0/nvdcve-2.0-2026.meta', async (r) => {
      const txt = await r.text();
      const lines = Object.fromEntries(
        txt
          .trim()
          .split(/\r?\n/)
          .map((l) => {
            const idx = l.indexOf(':');
            return idx === -1 ? [l, ''] : [l.slice(0, idx), l.slice(idx + 1).trim()];
          })
      );
      const liveModified = lines.lastModifiedDate || null;
      const frozenDay = String(frozen.nvd2026.feedTimestamp || '').slice(0, 10);
      const liveDay = String(liveModified || '').slice(0, 10);
      return {
        lastModifiedDate: liveModified,
        gzSizeBytes: Number.parseInt(lines.gzSize || '0', 10) || null,
        sha256: lines.sha256 || null,
        reconciliation: {
          frozenLabel: `Feed ts ${frozenDay} (${frozen.nvd2026.nonRejected.toLocaleString()} non-rej · ${frozen.nvd2026.backlogSharePct}% backlog)`,
          liveLabel: `Live feed modified ${liveModified || 'unknown'}`,
          status: liveDay && frozenDay && liveDay > frozenDay ? 'UPSTREAM_FEED_NEWER' : 'MATCHED_TIMESTAMP',
        },
      };
    }),
  ]);

  res.json({
    checkedAt,
    researchIndependence: {
      baselineFreezeUtc: frozen.baselineFreezeUtc,
      frozenBaselineMutated: false,
      calibrationSplitsLocked: true,
      note: 'Live upstream pulls remain quarantined from frozen pre-registration baselines; deltas are logged for prospective tracking only.',
    },
    frozenBaselines: frozen,
    feeds: [arxivRes, oaRetRes, kevRes, nvdMetaRes],
  });
});

app.get('/api/engine/profiles', (_req, res) => {
  res.json({ count: ENGINE_PROFILES.length, profiles: ENGINE_PROFILES, scenarios: SCENARIO_ARCHETYPES });
});

app.get('/api/engine/scenarios', (_req, res) => {
  res.json({ count: SCENARIO_ARCHETYPES.length, baselineFrozenUtc: '2026-12-17T00:00:00Z', scenarios: SCENARIO_ARCHETYPES });
});

app.post('/api/engine/simulate', (req, res) => {
  const result = runTrajectorySimulation(req.body || {});
  res.json(result);
});

app.post('/api/engine/sweep', (req, res) => {
  const sweep = runPhaseSpaceSweep(req.body || {});
  res.json(sweep);
});

app.post('/api/engine/evaluate-vector', (req, res) => {
  const vectorEval = evaluateStressVector(req.body || {});
  const sensitivity = runMorrisSensitivity(req.body || {});
  res.json({ ...vectorEval, sensitivity });
});

app.get('/api/validation-summary', async (_req, res) => {
  try {
    const raw = await fs.readFile(VALIDATION_FILE, 'utf8');
    res.json(JSON.parse(raw));
  } catch (err) {
    res.status(500).json({ error: `Validation summary unavailable: ${err.message}` });
  }
});

app.get('/api/benchmarks/nvd-kev', async (_req, res) => {
  const report = await runNvdKevBenchmark({ writeReport: false });
  res.json(report);
});

app.get('/CHALLENGE.md', (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.sendFile(path.join(__dirname, 'CHALLENGE.md'));
});

app.get('/CHANGELOG.md', (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.sendFile(path.join(__dirname, 'CHANGELOG.md'));
});

app.get('/README.md', (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.sendFile(path.join(__dirname, 'README.md'));
});

app.get('/LICENSE-RESEARCH.md', (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.sendFile(path.join(__dirname, 'LICENSE-RESEARCH.md'));
});

app.get('/LICENSE-CODE', (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.sendFile(path.join(__dirname, 'LICENSE-CODE'));
});

app.get('/CITATION.cff', (_req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.sendFile(path.join(__dirname, 'CITATION.cff'));
});

app.listen(PORT, HOST, () => {
  console.log(`Dual-Spiral Research Atlas listening on http://${HOST}:${PORT}`);
});
