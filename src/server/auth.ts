import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');
const EPHEMERAL_SIGNING_KEY = crypto.randomBytes(32).toString('hex');
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

interface StoredAdminAuth {
  salt: string;
  hash: string;
  createdAt: string;
}

const revokedTokens = new Set<string>();

function getSigningKey(): string {
  const configured = process.env.ADMIN_SESSION_SECRET?.trim();
  return configured && configured.length >= 16 ? configured : EPHEMERAL_SIGNING_KEY;
}

export function getEnvAdminPassword(): string {
  return (process.env.ADMIN_PASSWORD ?? '').trim();
}

function readStoredAuth(): StoredAdminAuth | null {
  if (!fs.existsSync(AUTH_FILE)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(AUTH_FILE, 'utf-8')) as Partial<StoredAdminAuth>;
    if (typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return {
        salt: parsed.salt,
        hash: parsed.hash,
        createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function getAdminAuthMode(): 'env' | 'claimed' | 'unconfigured' {
  if (getEnvAdminPassword().length > 0) {
    return 'env';
  }
  if (readStoredAuth() !== null) {
    return 'claimed';
  }
  return 'unconfigured';
}

export function timingSafeEqualStrings(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a, 'utf-8').digest();
  const digestB = crypto.createHash('sha256').update(b, 'utf-8').digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

export function hashPasswordScrypt(password: string, salt = crypto.randomBytes(16).toString('hex')): StoredAdminAuth {
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return {
    salt,
    hash: derived,
    createdAt: new Date().toISOString(),
  };
}

export function verifyScryptHash(password: string, stored: StoredAdminAuth): boolean {
  const derived = crypto.scryptSync(password, stored.salt, 64);
  const expected = Buffer.from(stored.hash, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function verifyAdminPassword(candidate: string): boolean {
  if (typeof candidate !== 'string' || candidate.length === 0) {
    return false;
  }
  const envPass = getEnvAdminPassword();
  if (envPass.length > 0) {
    return timingSafeEqualStrings(candidate, envPass);
  }
  const stored = readStoredAuth();
  if (!stored) return false;
  return verifyScryptHash(candidate, stored);
}

export function claimInitialAdminPassword(password: string): { ok: true } | { ok: false; error: string } {
  if (getAdminAuthMode() !== 'unconfigured') {
    return { ok: false, error: 'A senha de administrador já está configurada.' };
  }
  const trimmed = typeof password === 'string' ? password.trim() : '';
  if (trimmed.length < 8) {
    return { ok: false, error: 'A senha deve ter pelo menos 8 caracteres.' };
  }
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const record = hashPasswordScrypt(trimmed);
  fs.writeFileSync(AUTH_FILE, JSON.stringify(record, null, 2), { encoding: 'utf-8', flag: 'wx' });
  return { ok: true };
}

export function createSessionToken(nowMs = Date.now()): string {
  const jti = crypto.randomBytes(16).toString('hex');
  const exp = nowMs + SESSION_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ role: 'admin', jti, exp }), 'utf-8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSigningKey()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null, nowMs = Date.now()): boolean {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, providedSig] = parts;
  if (!payload || !providedSig) return false;

  const expectedSig = crypto.createHmac('sha256', getSigningKey()).update(payload).digest('base64url');
  const sigBufA = Buffer.from(providedSig, 'utf-8');
  const sigBufB = Buffer.from(expectedSig, 'utf-8');
  if (sigBufA.length !== sigBufB.length || !crypto.timingSafeEqual(sigBufA, sigBufB)) {
    return false;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      role?: string;
      jti?: string;
      exp?: number;
    };
    if (decoded.role !== 'admin' || typeof decoded.exp !== 'number' || typeof decoded.jti !== 'string') {
      return false;
    }
    if (nowMs > decoded.exp) {
      return false;
    }
    if (revokedTokens.has(decoded.jti)) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function revokeSessionToken(token: string | undefined | null): void {
  if (!token || typeof token !== 'string') return;
  const [payload] = token.split('.');
  if (!payload) return;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as { jti?: string };
    if (typeof decoded.jti === 'string') {
      revokedTokens.add(decoded.jti);
    }
  } catch {
    // Ignore malformed token on logout
  }
}

export function extractBearerToken(authHeader: string | undefined): string | null {
  if (!authHeader || typeof authHeader !== 'string') return null;
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : null;
}
