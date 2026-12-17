import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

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
