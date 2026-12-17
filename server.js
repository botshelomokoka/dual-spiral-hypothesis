import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  ENGINE_PROFILES,
  runTrajectorySimulation,
  runPhaseSpaceSweep,
} from './engine/dual_spiral_engine.mjs';
import { runNvdKevBenchmark } from './benchmarks/nvd_kev/run_nvd_kev_benchmark.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';
const CHALLENGES_FILE = path.join(__dirname, 'data', 'community_challenges.json');

app.use(express.json({ limit: '64kb' }));

const staticOptions = {
  setHeaders(res, filePath) {
    if (filePath.endsWith('.md')) {
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    }
  },
};

app.use(express.static(path.join(__dirname, 'visualization'), staticOptions));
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

app.get('/api/verify-live', async (_req, res) => {
  const checkedAt = new Date().toISOString();
  const headers = { 'User-Agent': 'DualSpiralResearchAtlas/1.0 (live-verification)' };
  const safeFetch = async (label, url, parser) => {
    const t0 = Date.now();
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      const r = await fetch(url, { headers, signal: controller.signal });
      clearTimeout(timer);
      if (!r.ok) {
        return { label, url, ok: false, status: r.status, ms: Date.now() - t0 };
      }
      const data = await parser(r);
      return { label, url, ok: true, status: r.status, ms: Date.now() - t0, ...data };
    } catch (err) {
      return { label, url, ok: false, error: err.message, ms: Date.now() - t0 };
    }
  };

  const [arxivRes, oaRetRes, kevRes] = await Promise.all([
    safeFetch('arXiv Monthly Submissions CSV', 'https://arxiv.org/stats/get_monthly_submissions', async (r) => {
      const txt = await r.text();
      const lines = txt.trim().split(/\r?\n/);
      const lastTwo = lines.slice(-2).map((l) => l.split(','));
      return { totalMonths: lines.length - 1, latestRows: lastTwo };
    }),
    safeFetch('OpenAlex Retracted Works', 'https://api.openalex.org/works?filter=is_retracted:true&per-page=1', async (r) => {
      const json = await r.json();
      return { totalRetractedWorks: json?.meta?.count ?? null };
    }),
    safeFetch('CISA KEV Live Catalog', 'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json', async (r) => {
      const json = await r.json();
      return {
        catalogVersion: json?.catalogVersion ?? null,
        totalKevCount: Array.isArray(json?.vulnerabilities) ? json.vulnerabilities.length : null,
      };
    }),
  ]);

  res.json({ checkedAt, feeds: [arxivRes, oaRetRes, kevRes] });
});

app.get('/api/engine/profiles', (_req, res) => {
  res.json({ count: ENGINE_PROFILES.length, profiles: ENGINE_PROFILES });
});

app.post('/api/engine/simulate', (req, res) => {
  const result = runTrajectorySimulation(req.body || {});
  res.json(result);
});

app.post('/api/engine/sweep', (req, res) => {
  const sweep = runPhaseSpaceSweep(req.body || {});
  res.json(sweep);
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
