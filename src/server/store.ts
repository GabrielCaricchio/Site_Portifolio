import fs from 'fs';
import path from 'path';
import { DEFAULT_PORTFOLIO_DATA } from '../shared/defaultPortfolio';
import { normalizePortfolioData } from '../shared/portfolioLogic';
import type { ContactMessage, PortfolioData } from '../shared/types';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

function ensureDataDirs(): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

export function getUploadsDir(): string {
  ensureDataDirs();
  return UPLOADS_DIR;
}

export function getPortfolio(): PortfolioData {
  ensureDataDirs();
  if (!fs.existsSync(PORTFOLIO_FILE)) {
    const seeded = structuredClone(DEFAULT_PORTFOLIO_DATA);
    fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(seeded, null, 2), 'utf-8');
    return seeded;
  }
  try {
    const raw = fs.readFileSync(PORTFOLIO_FILE, 'utf-8');
    return normalizePortfolioData(JSON.parse(raw));
  } catch {
    return structuredClone(DEFAULT_PORTFOLIO_DATA);
  }
}

export function savePortfolio(data: PortfolioData): PortfolioData {
  ensureDataDirs();
  const normalized = normalizePortfolioData(data);
  const tmpFile = `${PORTFOLIO_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(normalized, null, 2), 'utf-8');
  fs.renameSync(tmpFile, PORTFOLIO_FILE);
  return normalized;
}

export function resetPortfolio(): PortfolioData {
  const fresh = structuredClone(DEFAULT_PORTFOLIO_DATA);
  return savePortfolio(fresh);
}

export function getMessages(): ContactMessage[] {
  ensureDataDirs();
  if (!fs.existsSync(MESSAGES_FILE)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(MESSAGES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addMessage(entry: Omit<ContactMessage, 'id' | 'createdAt'>): ContactMessage {
  ensureDataDirs();
  const list = getMessages();
  const created: ContactMessage = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: entry.name,
    email: entry.email,
    message: entry.message,
    createdAt: new Date().toISOString(),
  };
  list.unshift(created);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(list, null, 2), 'utf-8');
  return created;
}

export function deleteMessage(id: string): boolean {
  ensureDataDirs();
  const list = getMessages();
  const next = list.filter((item) => item.id !== id);
  if (next.length === list.length) return false;
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(next, null, 2), 'utf-8');
  return true;
}

export function saveUploadedImage(filename: string, dataUrl: string): string {
  ensureDataDirs();
  const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/i);
  if (!match) {
    throw new Error('Formato de imagem inválido. Envie PNG, JPG, WEBP ou GIF.');
  }
  const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length > 4 * 1024 * 1024) {
    throw new Error('A imagem excede o limite de 4 MB.');
  }
  const baseName = path
    .basename(filename, path.extname(filename))
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 40) || 'imagem';
  const finalName = `${baseName}_${Date.now()}.${ext}`;
  const uploadsRoot = path.resolve(UPLOADS_DIR);
  const targetPath = path.resolve(uploadsRoot, finalName);
  if (!targetPath.startsWith(uploadsRoot + path.sep)) {
    throw new Error('Caminho de arquivo inválido.');
  }
  fs.writeFileSync(targetPath, buffer);
  return `/uploads/${finalName}`;
}

const ALLOWED_RESUME_EXTENSIONS = new Set([
  '.pdf',
  '.doc',
  '.docx',
  '.txt',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
]);

const MIME_TO_EXT: Record<string, string> = {
  'application/pdf': '.pdf',
  'application/msword': '.doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
  'text/plain': '.txt',
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/webp': '.webp',
};

export function saveUploadedResume(filename: string, dataUrl: string): string {
  ensureDataDirs();
  const match = dataUrl.match(/^data:([^;]+);base64,([A-Za-z0-9+/=]+)$/i);
  if (!match) {
    throw new Error('Arquivo inválido. Envie PDF, DOC, DOCX, TXT ou imagem.');
  }

  const mime = match[1].toLowerCase().trim();
  const rawExt = path.extname(filename).toLowerCase();
  const extFromMime = MIME_TO_EXT[mime];
  const ext = extFromMime ?? (ALLOWED_RESUME_EXTENSIONS.has(rawExt) && mime === 'application/octet-stream' ? rawExt : '');

  if (!ext || !ALLOWED_RESUME_EXTENSIONS.has(ext)) {
    throw new Error('Formato não suportado. Use PDF, DOC, DOCX, TXT, PNG, JPG ou WEBP.');
  }

  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length === 0) {
    throw new Error('O arquivo selecionado está vazio.');
  }
  if (buffer.length > 8 * 1024 * 1024) {
    throw new Error('O arquivo do currículo excede o limite de 8 MB.');
  }

  const baseName =
    path
      .basename(filename, path.extname(filename))
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 40) || 'curriculo';
  const finalName = `cv_${baseName}_${Date.now()}${ext}`;
  const uploadsRoot = path.resolve(UPLOADS_DIR);
  const targetPath = path.resolve(uploadsRoot, finalName);
  if (!targetPath.startsWith(uploadsRoot + path.sep)) {
    throw new Error('Caminho de arquivo inválido.');
  }
  fs.writeFileSync(targetPath, buffer);
  return `/uploads/${finalName}`;
}

