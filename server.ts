import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import {
  LiaServiceError,
  askLiaWithGemini,
  type LiaHistoryEntry,
} from './src/server/liaPrompt.ts';

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ROOT_DIR = import.meta.dirname;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/lia', async (req: Request, res: Response) => {
    try {
      const body = (req.body ?? {}) as {
        message?: unknown;
        history?: unknown;
      };
      const message = typeof body.message === 'string' ? body.message : '';
      const history = Array.isArray(body.history)
        ? (body.history as LiaHistoryEntry[])
        : [];

      const result = await askLiaWithGemini(message, history);
      res.status(200).json(result);
    } catch (error: unknown) {
      if (error instanceof LiaServiceError) {
        res.status(error.statusCode).json({ error: error.message });
        return;
      }
      const fallbackMessage =
        error instanceof Error
          ? error.message
          : 'Erro interno ao consultar a LIA.';
      res.status(500).json({ error: fallbackMessage });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.get('/{*path}', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`BiositesAI server listening on http://${HOST}:${PORT}`);
  });
}

void startServer();
