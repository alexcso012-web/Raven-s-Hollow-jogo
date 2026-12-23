import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const GAME_HTML_PATH = path.join(__dirname, 'Ravens_Hollow_Cap5_Ato1 (2).html');

app.disable('x-powered-by');

app.get('/', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(GAME_HTML_PATH);
});

app.get('/index.html', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(GAME_HTML_PATH);
});

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use((req, res) => {
  if (req.method === 'GET' || req.method === 'HEAD') {
    res.setHeader('Cache-Control', 'no-cache');
    return res.sendFile(GAME_HTML_PATH);
  }
  return res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, HOST, () => {
  console.log(`Raven's Hollow server running at http://${HOST}:${PORT}`);
});
