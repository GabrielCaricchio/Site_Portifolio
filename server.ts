import dotenv from 'dotenv';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import {
  claimInitialAdminPassword,
  createSessionToken,
  extractBearerToken,
  getAdminAuthMode,
  revokeSessionToken,
  verifyAdminPassword,
  verifySessionToken,
} from './src/server/auth';
import {
  addMessage,
  deleteMessage,
  getMessages,
  getPortfolio,
  getUploadsDir,
  resetPortfolio,
  savePortfolio,
  saveUploadedImage,
  saveUploadedResume,
} from './src/server/store';
import { validateContactMessage, validatePortfolioPayload } from './src/shared/portfolioLogic';

dotenv.config();

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req.headers.authorization);
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Acesso não autorizado. Faça login como administrador.' });
    return;
  }
  next();
}

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '14mb' }));
  app.use(
    '/uploads',
    express.static(getUploadsDir(), {
      setHeaders: (res) => {
        res.setHeader('X-Content-Type-Options', 'nosniff');
      },
    })
  );

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      nodeVersion: process.version,
      mode: 'react',
    });
  });

  app.get('/api/admin/status', (req, res) => {
    const token = extractBearerToken(req.headers.authorization);
    res.json({
      authenticated: verifySessionToken(token),
      mode: getAdminAuthMode(),
    });
  });

  app.post('/api/admin/login', async (req, res) => {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const mode = getAdminAuthMode();
    if (mode === 'unconfigured') {
      res.status(400).json({ error: 'Configure a senha inicial do administrador primeiro.' });
      return;
    }
    if (!verifyAdminPassword(password)) {
      await new Promise((resolve) => setTimeout(resolve, 250));
      res.status(401).json({ error: 'Senha incorreta. Tente novamente.' });
      return;
    }
    res.json({ token: createSessionToken() });
  });

  app.post('/api/admin/setup', (req, res) => {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const result = claimInitialAdminPassword(password);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    res.status(201).json({ token: createSessionToken() });
  });

  app.post('/api/admin/logout', (req, res) => {
    const token = extractBearerToken(req.headers.authorization);
    revokeSessionToken(token);
    res.json({ ok: true });
  });

  app.get('/api/portfolio', (_req, res) => {
    res.json(getPortfolio());
  });

  app.put('/api/portfolio', requireAdminAuth, (req, res) => {
    const validation = validatePortfolioPayload(req.body);
    if (!validation.ok) {
      res.status(400).json({ error: validation.error });
      return;
    }
    const saved = savePortfolio(validation.data);
    res.json(saved);
  });

  app.post('/api/portfolio/reset', requireAdminAuth, (_req, res) => {
    const fresh = resetPortfolio();
    res.json(fresh);
  });

  app.post('/api/upload', requireAdminAuth, (req, res) => {
    const filename = typeof req.body?.filename === 'string' ? req.body.filename : 'foto.png';
    const dataUrl = typeof req.body?.dataUrl === 'string' ? req.body.dataUrl : '';
    try {
      const url = saveUploadedImage(filename, dataUrl);
      res.status(201).json({ url });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Falha no upload de imagem.';
      res.status(400).json({ error: message });
    }
  });

  app.post('/api/upload-resume', requireAdminAuth, (req, res) => {
    const filename = typeof req.body?.filename === 'string' ? req.body.filename : 'curriculo.pdf';
    const dataUrl = typeof req.body?.dataUrl === 'string' ? req.body.dataUrl : '';
    try {
      const url = saveUploadedResume(filename, dataUrl);
      res.status(201).json({ url });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Falha no upload do currículo.';
      res.status(400).json({ error: message });
    }
  });

  app.get('/api/messages', requireAdminAuth, (_req, res) => {
    res.json(getMessages());
  });

  app.post('/api/contact', (req, res) => {
    const validated = validateContactMessage(req.body ?? {});
    if (!validated.ok) {
      res.status(400).json({ error: validated.error });
      return;
    }
    const created = addMessage(validated.value);
    res.status(201).json(created);
  });

  app.delete('/api/messages/:id', requireAdminAuth, (req, res) => {
    const ok = deleteMessage(req.params.id);
    if (!ok) {
      res.status(404).json({ error: 'Mensagem não encontrada.' });
      return;
    }
    res.json({ deleted: true });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'Endpoint não encontrado.' });
        return;
      }
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(503).send('Build da aplicação React não encontrado. Execute npm run build.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
